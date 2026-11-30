from datetime import date, datetime

from odoo.exceptions import ValidationError
from odoo.tests.common import TransactionCase, tagged


@tagged('post_install', '-at_install')
class TestUmkmErp(TransactionCase):
    """Pengujian terintegrasi modul umkm_erp untuk CV Nusantara Roastery & Artisan Bakery."""

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.company = cls.env.ref('base.main_company')
        cls.company.write({
            'umkm_tax_regime': 'pp55_final',
            'umkm_pph_final_rate': 0.5,
        })

    def test_01_seed_data_integrity(self):
        """Memastikan seluruh master data UMKM (perusahaan, karyawan, partner, produk, BOM, lokasi) lengkap."""
        self.assertEqual(self.company.name, 'CV Nusantara Roastery & Artisan Bakery')
        self.assertEqual(self.company.umkm_nib, '1248000918273')
        self.assertEqual(self.company.umkm_npwp, '91.482.731.8-652.000')
        self.assertEqual(self.company.umkm_tax_regime, 'pp55_final')
        self.assertAlmostEqual(self.company.umkm_pph_final_rate, 0.5)

        # 3 sub-lokasi gudang UMKM
        for loc_xmlid in ('umkm_erp.loc_umkm_bahan_baku', 'umkm_erp.loc_umkm_barang_jadi', 'umkm_erp.loc_umkm_karantina_qc'):
            loc = self.env.ref(loc_xmlid)
            self.assertEqual(loc.usage, 'internal')

        # 10 karyawan & 5 departemen
        employees = self.env['hr.employee'].search([('company_id', '=', self.company.id)])
        self.assertGreaterEqual(len(employees), 10)

        # 12 bahan baku/kemasan + 8 produk jadi
        raw_items = self.env['product.template'].search([('umkm_sku', '=like', 'RM-%')])
        fg_items = self.env['product.template'].search([('umkm_sku', '=like', 'FG-%')])
        self.assertEqual(len(raw_items), 12)
        self.assertEqual(len(fg_items), 8)

        # 8 BOM produk jadi
        boms = self.env['mrp.bom'].search([('product_tmpl_id', 'in', fg_items.ids)])
        self.assertEqual(len(boms), 8)
        for bom in boms:
            self.assertTrue(bom.bom_line_ids, f"BOM untuk {bom.product_tmpl_id.umkm_sku} tidak boleh kosong.")

    def test_02_product_margin_computation(self):
        """Menguji perhitungan umkm_margin_pct pada product.template."""
        prod_arj250 = self.env.ref('umkm_erp.prod_fg_kop_arj250')
        # Harga jual 75.000, Target HPP 43.000 -> ((75000 - 43000) / 75000) * 100 = 42.6667%
        expected_margin = ((75000.0 - 43000.0) / 75000.0) * 100.0
        self.assertAlmostEqual(prod_arj250.umkm_margin_pct, expected_margin, places=2)

        # Edge case: list_price == 0 harus menghasilkan margin 0.0
        zero_prod = self.env['product.template'].create({
            'name': 'Produk Uji Harga Nol',
            'umkm_sku': 'TEST-ZERO',
            'list_price': 0.0,
            'umkm_hpp_target': 10000.0,
        })
        self.assertEqual(zero_prod.umkm_margin_pct, 0.0)

    def test_03_sale_order_margin_and_pph_final(self):
        """Menguji perhitungan HPP, margin kotor, dan PPh Final 0.5% pada sale.order."""
        partner = self.env.ref('umkm_erp.partner_cust_001')
        prod_arj250 = self.env.ref('umkm_erp.prod_fg_kop_arj250').product_variant_id
        prod_choc150 = self.env.ref('umkm_erp.prod_fg_kue_choc150').product_variant_id

        order = self.env['sale.order'].create({
            'partner_id': partner.id,
            'company_id': self.company.id,
            'umkm_sales_channel': 'b2b_cafe',
            'order_line': [
                (0, 0, {
                    'product_id': prod_arj250.id,
                    'product_uom_qty': 10.0,
                    'price_unit': 75000.0,
                    'tax_id': [(5, 0, 0)],
                }),
                (0, 0, {
                    'product_id': prod_choc150.id,
                    'product_uom_qty': 5.0,
                    'price_unit': 42000.0,
                    'tax_id': [(5, 0, 0)],
                }),
            ],
        })
        # Omzet = 10*75000 + 5*42000 = 750.000 + 210.000 = 960.000
        # HPP = 10*43000 + 5*22000 = 430.000 + 110.000 = 540.000
        # Margin = 420.000 (43.75%)
        # PPh Final 0.5% = 960.000 * 0.005 = 4.800
        self.assertAlmostEqual(order.amount_untaxed, 960000.0)
        self.assertAlmostEqual(order.umkm_total_hpp, 540000.0)
        self.assertAlmostEqual(order.umkm_gross_margin, 420000.0)
        self.assertAlmostEqual(order.umkm_gross_margin_pct, 43.75, places=2)
        self.assertAlmostEqual(order.umkm_pph_final_est, 4800.0)

        # Jika rezim pajak berubah ke pkp_normal, estimasi PPh Final harus 0
        self.company.umkm_tax_regime = 'pkp_normal'
        order._compute_umkm_margin_tax()
        self.assertAlmostEqual(order.umkm_pph_final_est, 0.0)
        self.company.umkm_tax_regime = 'pp55_final'

    def test_04_production_batch_workflow_and_constraints(self):
        """Menguji alur status QC, sequence, relasi MO, dan constraint pada umkm.production.batch."""
        prod_arj250 = self.env.ref('umkm_erp.prod_fg_kop_arj250').product_variant_id
        emp_roaster = self.env.ref('umkm_erp.emp_003')

        with self.assertRaises(ValidationError):
            self.env['umkm.production.batch'].create({
                'product_id': prod_arj250.id,
                'qty_planned': 0.0,
            })

        batch = self.env['umkm.production.batch'].create({
            'date': date(2026, 11, 21),
            'company_id': self.company.id,
            'responsible_id': emp_roaster.id,
            'product_id': prod_arj250.id,
            'qty_planned': 30.0,
        })
        self.assertTrue(batch.name.startswith('BATCH/'))
        self.assertEqual(batch.qc_status, 'draft')

        batch.action_start()
        self.assertEqual(batch.qc_status, 'in_progress')

        batch.action_qc_pending()
        self.assertEqual(batch.qc_status, 'qc_pending')

        batch.action_pass_qc()
        self.assertEqual(batch.qc_status, 'passed')
        self.assertEqual(batch.qty_actual, 30.0)

        with self.assertRaises(ValidationError):
            batch.write({'qty_actual': -1.0})

        batch.action_reject_qc()
        self.assertEqual(batch.qc_status, 'rejected')
        batch.action_reset_draft()
        self.assertEqual(batch.qc_status, 'draft')

        # Uji keterkaitan dengan mrp.production
        mo = self.env['mrp.production'].create({
            'product_id': prod_arj250.id,
            'product_qty': 30.0,
            'bom_id': self.env.ref('umkm_erp.bom_fg_kop_arj250').id,
            'umkm_batch_id': batch.id,
            'umkm_roast_profile': 'medium',
            'umkm_qc_status': 'passed',
            'umkm_shrinkage_pct': 18.5,
        })
        self.assertIn(mo, batch.production_ids)
        self.assertAlmostEqual(mo.umkm_shrinkage_pct, 18.5)

    def test_05_tax_summary_aggregation_and_constraints(self):
        """Menguji agregasi omzet, HPP, PPh Final 0.5%, dan constraint tanggal pada umkm.tax.summary."""
        with self.assertRaises(ValidationError):
            self.env['umkm.tax.summary'].create({
                'name': '2026-INVALID',
                'date_start': date(2026, 12, 31),
                'date_end': date(2026, 12, 1),
                'company_id': self.company.id,
            })

        partner = self.env.ref('umkm_erp.partner_cust_002')
        prod_hsb250 = self.env.ref('umkm_erp.prod_fg_kop_hsb250').product_variant_id

        # Order terkonfirmasi pada Desember 2026 (terisolasi dari seed data November 2026)
        confirmed_order = self.env['sale.order'].create({
            'partner_id': partner.id,
            'company_id': self.company.id,
            'date_order': datetime(2026, 12, 10, 10, 0, 0),
            'umkm_sales_channel': 'b2b_cafe',
            'order_line': [(0, 0, {
                'product_id': prod_hsb250.id,
                'product_uom_qty': 20.0,
                'price_unit': 60000.0,
                'tax_id': [(5, 0, 0)],
            })],
        })
        confirmed_order.action_confirm()

        # Order draft pada Desember 2026 tidak boleh ikut terhitung
        self.env['sale.order'].create({
            'partner_id': partner.id,
            'company_id': self.company.id,
            'date_order': datetime(2026, 12, 12, 10, 0, 0),
            'umkm_sales_channel': 'b2b_cafe',
            'order_line': [(0, 0, {
                'product_id': prod_hsb250.id,
                'product_uom_qty': 10.0,
                'price_unit': 60000.0,
                'tax_id': [(5, 0, 0)],
            })],
        })

        summary = self.env['umkm.tax.summary'].create({
            'name': '2026-12',
            'date_start': date(2026, 12, 1),
            'date_end': date(2026, 12, 31),
            'company_id': self.company.id,
        })
        summary.action_recompute()

        # Omzet = 20 * 60.000 = 1.200.000
        # HPP = 20 * 34.000 = 680.000
        # Laba Kotor = 520.000
        # PPh Final 0.5% = 6.000
        self.assertAlmostEqual(summary.total_gross_revenue, 1200000.0)
        self.assertAlmostEqual(summary.total_hpp, 680000.0)
        self.assertAlmostEqual(summary.total_gross_profit, 520000.0)
        self.assertAlmostEqual(summary.pph_final_amount, 6000.0)

        summary.action_confirm()
        self.assertEqual(summary.state, 'confirmed')
        summary.write({'ntpn_code': 'NTPN-202612-0001'})
        summary.action_mark_paid()
        self.assertEqual(summary.state, 'paid')
        self.assertTrue(summary.payment_date)
