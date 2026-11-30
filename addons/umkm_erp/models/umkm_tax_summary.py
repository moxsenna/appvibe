from datetime import datetime, time

from odoo import _, api, fields, models
from odoo.exceptions import ValidationError


class UmkmTaxSummary(models.Model):
    _name = 'umkm.tax.summary'
    _description = 'Ringkasan Omzet & PPh Final UMKM'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _order = 'date_start desc, id desc'

    name = fields.Char(
        string="Periode Pajak",
        required=True,
        tracking=True,
    )
    date_start = fields.Date(
        string="Tanggal Mulai",
        required=True,
        tracking=True,
    )
    date_end = fields.Date(
        string="Tanggal Selesai",
        required=True,
        tracking=True,
    )
    company_id = fields.Many2one(
        'res.company',
        string="Perusahaan",
        required=True,
        default=lambda self: self.env.company,
    )
    currency_id = fields.Many2one(
        'res.currency',
        string="Mata Uang",
        related='company_id.currency_id',
        store=True,
    )
    total_gross_revenue = fields.Monetary(
        string="Total Omzet Bruto",
        compute='_compute_tax_summary',
        store=True,
        currency_field='currency_id',
    )
    total_hpp = fields.Monetary(
        string="Total HPP",
        compute='_compute_tax_summary',
        store=True,
        currency_field='currency_id',
    )
    total_gross_profit = fields.Monetary(
        string="Laba Kotor",
        compute='_compute_tax_summary',
        store=True,
        currency_field='currency_id',
    )
    pph_final_amount = fields.Monetary(
        string="PPh Final UMKM (0.5%)",
        compute='_compute_tax_summary',
        store=True,
        currency_field='currency_id',
    )
    state = fields.Selection(
        selection=[
            ('draft', 'Draft'),
            ('confirmed', 'Terkonfirmasi'),
            ('paid', 'Sudah Lapor & Bayar'),
        ],
        default='draft',
        tracking=True,
        string="Status",
    )
    payment_date = fields.Date(
        string="Tanggal Setor Pajak",
        tracking=True,
    )
    ntpn_code = fields.Char(
        string="Kode NTPN",
        tracking=True,
    )

    @api.constrains('date_start', 'date_end')
    def _check_dates(self):
        for rec in self:
            if rec.date_start and rec.date_end and rec.date_start > rec.date_end:
                raise ValidationError(_("Tanggal Mulai tidak boleh lebih besar dari Tanggal Selesai."))

    @api.depends('date_start', 'date_end', 'company_id', 'company_id.umkm_tax_regime', 'company_id.umkm_pph_final_rate')
    def _compute_tax_summary(self):
        SaleOrder = self.env['sale.order']
        for rec in self:
            if not rec.date_start or not rec.date_end or not rec.company_id:
                rec.total_gross_revenue = 0.0
                rec.total_hpp = 0.0
                rec.total_gross_profit = 0.0
                rec.pph_final_amount = 0.0
                continue

            start_dt = datetime.combine(rec.date_start, time.min)
            end_dt = datetime.combine(rec.date_end, time.max)
            orders = SaleOrder.search([
                ('company_id', '=', rec.company_id.id),
                ('state', 'in', ('sale', 'done')),
                ('date_order', '>=', fields.Datetime.to_string(start_dt)),
                ('date_order', '<=', fields.Datetime.to_string(end_dt)),
            ])
            gross_revenue = sum(orders.mapped('amount_untaxed'))
            total_hpp = sum(orders.mapped('umkm_total_hpp'))
            rec.total_gross_revenue = gross_revenue
            rec.total_hpp = total_hpp
            rec.total_gross_profit = gross_revenue - total_hpp
            if rec.company_id.umkm_tax_regime == 'pp55_final':
                rate = rec.company_id.umkm_pph_final_rate or 0.0
                rec.pph_final_amount = gross_revenue * (rate / 100.0)
            else:
                rec.pph_final_amount = 0.0

    def action_recompute(self):
        self._compute_tax_summary()

    def action_confirm(self):
        for rec in self:
            rec.state = 'confirmed'

    def action_mark_paid(self):
        for rec in self:
            if not rec.payment_date:
                rec.payment_date = fields.Date.context_today(self)
            rec.state = 'paid'

    def action_reset_draft(self):
        for rec in self:
            rec.state = 'draft'
