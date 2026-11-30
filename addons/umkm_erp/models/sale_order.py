from odoo import api, fields, models


class SaleOrder(models.Model):
    _inherit = 'sale.order'

    umkm_sales_channel = fields.Selection(
        selection=[
            ('b2b_cafe', 'B2B Kafe/Resto'),
            ('b2b_reseller', 'B2B Reseller'),
            ('b2c_retail', 'B2C Retail/Online'),
        ],
        default='b2b_cafe',
        string="Kanal Penjualan",
    )
    umkm_total_hpp = fields.Monetary(
        string="Total HPP",
        compute='_compute_umkm_margin_tax',
        store=True,
        currency_field='currency_id',
    )
    umkm_gross_margin = fields.Monetary(
        string="Margin Kotor",
        compute='_compute_umkm_margin_tax',
        store=True,
        currency_field='currency_id',
    )
    umkm_gross_margin_pct = fields.Float(
        string="Margin Kotor (%)",
        compute='_compute_umkm_margin_tax',
        store=True,
    )
    umkm_pph_final_est = fields.Monetary(
        string="Estimasi PPh Final (0.5%)",
        compute='_compute_umkm_margin_tax',
        store=True,
        currency_field='currency_id',
    )

    @api.depends(
        'order_line.product_uom_qty',
        'order_line.product_id',
        'order_line.product_id.product_tmpl_id.umkm_hpp_target',
        'order_line.product_id.standard_price',
        'amount_untaxed',
        'company_id.umkm_tax_regime',
        'company_id.umkm_pph_final_rate',
    )
    def _compute_umkm_margin_tax(self):
        for order in self:
            total_hpp = 0.0
            for line in order.order_line:
                if line.product_id:
                    unit_hpp = line.product_id.product_tmpl_id.umkm_hpp_target or line.product_id.standard_price
                    total_hpp += line.product_uom_qty * unit_hpp

            order.umkm_total_hpp = total_hpp
            order.umkm_gross_margin = order.amount_untaxed - total_hpp

            if order.amount_untaxed and order.amount_untaxed > 0:
                order.umkm_gross_margin_pct = (order.umkm_gross_margin / order.amount_untaxed) * 100.0
            else:
                order.umkm_gross_margin_pct = 0.0

            if order.company_id.umkm_tax_regime == 'pp55_final':
                rate = order.company_id.umkm_pph_final_rate or 0.0
                order.umkm_pph_final_est = order.amount_untaxed * (rate / 100.0)
            else:
                order.umkm_pph_final_est = 0.0
