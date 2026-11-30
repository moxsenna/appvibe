from odoo import fields, models


class MrpProduction(models.Model):
    _inherit = 'mrp.production'

    umkm_batch_id = fields.Many2one(
        'umkm.production.batch',
        string="Batch Produksi UMKM",
        ondelete='set null',
    )
    umkm_roast_profile = fields.Selection(
        selection=[
            ('light', 'Light Roast'),
            ('medium', 'Medium Roast'),
            ('medium_dark', 'Medium-Dark'),
            ('dark', 'Dark Roast'),
            ('non_coffee', 'Non-Kopi / Bakery'),
        ],
        default='medium',
        string="Profil Sangrai / Proses",
    )
    umkm_qc_status = fields.Selection(
        selection=[
            ('pending', 'Menunggu QC'),
            ('passed', 'Lolos QC'),
            ('rejected', 'Ditolak / Karantina'),
        ],
        default='pending',
        string="Status QC",
    )
    umkm_qc_notes = fields.Text(string="Catatan QC")
    umkm_shrinkage_pct = fields.Float(
        string="Susut Produksi (%)",
        default=0.0,
    )
