from odoo import api, fields, models


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    umkm_sku = fields.Char(string="Kode SKU UMKM", index=True)
    umkm_category_type = fields.Selection(
        selection=[
            ('raw_material', 'Bahan Baku'),
            ('packaging', 'Kemasan'),
            ('finished_good', 'Produk Jadi'),
            ('bundle', 'Paket/Hampers'),
        ],
        string="Tipe Item UMKM",
    )
    umkm_hpp_target = fields.Float(
        string="Target HPP (IDR)",
        digits='Product Price',
    )
    umkm_margin_pct = fields.Float(
        string="Estimasi Margin (%)",
        compute='_compute_umkm_margin',
        store=True,
    )
    umkm_shelf_life_days = fields.Integer(
        string="Masa Simpan (Hari)",
        default=90,
    )

    @api.depends('list_price', 'umkm_hpp_target')
    def _compute_umkm_margin(self):
        for rec in self:
            if rec.list_price and rec.list_price > 0:
                rec.umkm_margin_pct = ((rec.list_price - rec.umkm_hpp_target) / rec.list_price) * 100.0
            else:
                rec.umkm_margin_pct = 0.0
