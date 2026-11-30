{
    'name': 'UMKM ERP - CV Nusantara Roastery & Artisan Bakery',
    'version': '18.0.1.0.0',
    'category': 'Manufacturing/Operations',
    'summary': 'Sistem ERP Terintegrasi untuk UMKM Manufaktur Kopi & Bakery (PP 55/2022 PPh Final 0.5%, Batch QC, HPP & Margin)',
    'description': """
Modul kustom Odoo 18.0 untuk operasional UMKM CV Nusantara Roastery & Artisan Bakery:
- Identitas Legalitas UMKM (NIB, NPWP, Sertifikat Halal, Rezim Pajak PP 55/2022)
- Pelacakan SKU, Target HPP, dan Estimasi Margin pada Produk
- Analisis Kanal Penjualan (B2B/B2C), HPP Order, Margin Kotor, dan Estimasi PPh Final 0.5%
- Manajemen Batch Produksi & Quality Control (QC) terhubung dengan Manufacturing Order
- Rekapitulasi Omzet, Laba Kotor, dan Kewajiban PPh Final 0.5% Bulanan + Cetak PDF
    """,
    'author': 'CV Nusantara Roastery & Artisan Bakery',
    'license': 'LGPL-3',
    'depends': [
        'base',
        'contacts',
        'sale_management',
        'purchase',
        'stock',
        'mrp',
        'account',
        'hr',
    ],
    'data': [
        'security/umkm_security.xml',
        'security/ir.model.access.csv',
        'data/umkm_sequence_data.xml',
        'data/res_company_data.xml',
        'data/res_partner_data.xml',
        'data/hr_employee_data.xml',
        'data/product_data.xml',
        'data/bom_data.xml',
        'data/umkm_operations_data.xml',
        'views/res_company_views.xml',
        'views/product_views.xml',
        'views/sale_order_views.xml',
        'views/mrp_production_views.xml',
        'views/umkm_production_batch_views.xml',
        'views/umkm_tax_summary_views.xml',
        'views/umkm_menus.xml',
        'report/umkm_reports.xml',
        'report/umkm_batch_report.xml',
        'report/umkm_tax_report.xml',
    ],
    'installable': True,
    'application': True,
}
