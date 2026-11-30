from odoo import fields, models


class ResCompany(models.Model):
    _inherit = 'res.company'

    umkm_nib = fields.Char(string="NIB")
    umkm_npwp = fields.Char(string="NPWP")
    umkm_halal_cert = fields.Char(string="No. Sertifikat Halal")
    umkm_tax_regime = fields.Selection(
        selection=[
            ('pp55_final', 'PP 55/2022 - PPh Final 0.5%'),
            ('pkp_normal', 'PKP Normal (PPN 11%)'),
        ],
        default='pp55_final',
        string="Rezim Pajak UMKM",
    )
    umkm_pph_final_rate = fields.Float(
        default=0.5,
        string="Tarif PPh Final (%)",
    )
