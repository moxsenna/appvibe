from odoo import _, api, fields, models
from odoo.exceptions import ValidationError


class UmkmProductionBatch(models.Model):
    _name = 'umkm.production.batch'
    _description = 'Batch Produksi & QC UMKM'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _order = 'date desc, id desc'

    name = fields.Char(
        string="No. Batch",
        required=True,
        copy=False,
        readonly=True,
        default='New',
    )
    date = fields.Date(
        string="Tanggal Produksi",
        required=True,
        default=fields.Date.context_today,
        tracking=True,
    )
    company_id = fields.Many2one(
        'res.company',
        string="Perusahaan",
        required=True,
        default=lambda self: self.env.company,
    )
    responsible_id = fields.Many2one(
        'hr.employee',
        string="Penanggung Jawab",
        tracking=True,
    )
    product_id = fields.Many2one(
        'product.product',
        string="Produk Jadi",
        required=True,
        tracking=True,
    )
    qty_planned = fields.Float(
        string="Target Qty",
        required=True,
        default=1.0,
        tracking=True,
    )
    qty_actual = fields.Float(
        string="Qty Aktual Lolos QC",
        tracking=True,
    )
    qc_status = fields.Selection(
        selection=[
            ('draft', 'Draft'),
            ('in_progress', 'Proses Produksi'),
            ('qc_pending', 'Menunggu QC'),
            ('passed', 'Lolos QC'),
            ('rejected', 'Ditolak'),
        ],
        default='draft',
        tracking=True,
        string="Status Batch & QC",
    )
    qc_notes = fields.Text(string="Catatan Kualitas & Organoleptik")
    production_ids = fields.One2many(
        'mrp.production',
        'umkm_batch_id',
        string="Manufacturing Orders",
    )

    @api.constrains('qty_planned', 'qty_actual')
    def _check_quantities(self):
        for rec in self:
            if rec.qty_planned <= 0:
                raise ValidationError(_("Target Qty harus lebih besar dari 0."))
            if rec.qty_actual < 0:
                raise ValidationError(_("Qty Aktual Lolos QC tidak boleh bernilai negatif."))

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if vals.get('name', 'New') == 'New':
                vals['name'] = self.env['ir.sequence'].next_by_code('umkm.production.batch') or 'New'
        return super().create(vals_list)

    def action_start(self):
        for rec in self:
            rec.qc_status = 'in_progress'

    def action_qc_pending(self):
        for rec in self:
            rec.qc_status = 'qc_pending'

    def action_pass_qc(self):
        for rec in self:
            if not rec.qty_actual:
                rec.qty_actual = rec.qty_planned
            rec.qc_status = 'passed'

    def action_reject_qc(self):
        for rec in self:
            rec.qc_status = 'rejected'

    def action_reset_draft(self):
        for rec in self:
            rec.qc_status = 'draft'
