import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Factory,
  FileCheck2,
  FileSpreadsheet,
  Globe,
  Layers,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  QrCode,
  Radio,
  Receipt,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Snowflake,
  Sun,
  TrendingUp,
  UserCheck,
  Users,
  Warehouse,
  X,
  XCircle,
} from "lucide-react";
import { PortfolioReturnPill } from "@/components/demos/DemoShell";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

type DivisionId =
  | "cc01"
  | "cc06"
  | "cc05"
  | "cc04"
  | "cc07"
  | "cc08"
  | "cc03"
  | "cc02";

type RoleId =
  | "Director SBRN"
  | "QA Inspector SBRN"
  | "Manufacturing Manager"
  | "Stock Manager"
  | "Purchase Manager"
  | "Sales Manager"
  | "Field IoT Engineer SBRN"
  | "Accounts Manager"
  | "HR Manager";

type PoWorkflowState = "Draft" | "Pending Director Approval" | "Approved" | "Rejected";
type WoGateState = "Draft" | "Released" | "QC Pending" | "QC Passed" | "Completed";
type CommissioningState = "Draft" | "Submitted for Sign-off" | "Accepted" | "Revision Needed";
type AlertLevel = "Normal" | "Warning" | "Critical";
type TaxRegime = "pp55_final" | "pkp_ppn11" | "pkp_pmk131";
type CrmStage = "Lead" | "Opportunity" | "Quotation" | "Sales Order";

interface PurchaseOrderDoc {
  id: string;
  date: string;
  supplierCode: string;
  supplierName: string;
  currency: "IDR" | "USD -> IDR";
  itemsSummary: string;
  amountIdr: number;
  workflowState: PoWorkflowState;
  quarantineRequired: boolean;
  landedCostIdr?: number;
}

interface BatteryCellReading {
  cellSerial: string;
  voltageV: number;
  irMohm: number;
  capacityAh: number;
  passFail: "Pass" | "Fail";
}

type LocalizedText = { id: string; en: string };

interface BomLine {
  code: string;
  name: LocalizedText;
  qty: number;
  uom: string;
  unitCostIdr: number;
  isSubAssembly?: boolean;
}

interface BomItem {
  sku: string;
  bomId: string;
  name: string;
  level: "Sub-Assembly (Level 1)" | "Finished Good (Level 2)";
  tkdnPct: number | null;
  warrantyDays: number | null;
  routingCode: string;
  operationsCostIdr: number;
  materialCostIdr: number;
  totalHppIdr: number;
  sellingPriceIdr: number | null;
  workstation: string;
  lines: BomLine[];
}

interface WorkOrderDoc {
  id: string;
  itemCode: string;
  itemName: LocalizedText;
  bomId: string;
  qty: number;
  salesOrderRef: LocalizedText;
  workstation: string;
  state: WoGateState;
  thermalTempC: number | null;
  totalCostIdr: number;
}

interface WarehouseSummary {
  id: string;
  shortName: LocalizedText;
  erpName: LocalizedText;
  type: string;
  totalSkus: number;
  valuationIdr: number;
  highlight: LocalizedText;
}

interface SerialRecord {
  serialNo: string;
  itemCode: string;
  itemName: string;
  customerCode: string;
  customerName: string;
  iotDeviceId: string;
  commissioningStatus: "Factory Ready" | "In Transit" | "Commissioned" | "Maintenance Required";
  commissioningDate: string | null;
  warrantyDays: number;
  warrantyExpiry: string | null;
  lastTempC: number;
  lastTelemetryAt: string;
  batterySocPct: number;
}

interface SupplierItem {
  code: string;
  name: string;
  group: LocalizedText;
  origin: LocalizedText;
  items: LocalizedText;
  terms: LocalizedText;
  leadDays: number;
}

interface CustomerItem {
  code: string;
  name: string;
  group: LocalizedText;
  city: LocalizedText;
  products: string;
  terms: LocalizedText;
  creditLimitIdr: number;
}

interface CrmDeal {
  id: string;
  customerCode: string;
  customerName: string;
  channel: LocalizedText;
  stage: CrmStage;
  items: string;
  revenueIdr: number;
  hppIdr: number;
  contractRef: string;
  requiresCommissioning: boolean;
}

interface TelemetryLog {
  id: string;
  loggedAt: string;
  serialNo: string;
  itemCode: string;
  customerName: string;
  deviceId: string;
  chamberTempC: number;
  ambientTempC: number;
  batterySocPct: number;
  solarWatt: number;
  compressorStatus: "Running" | "Idle" | "Defrost" | "Fault";
  alertLevel: AlertLevel;
  gpsCoords: string;
  linkedIssue: string | null;
  remarks: LocalizedText;
}

interface SupportIssue {
  id: string;
  createdAt: string;
  serialNo: string;
  customerName: string;
  subject: string;
  priority: "Medium" | "High" | "Critical";
  assignedTo: string;
  status: "Open" | "Maintenance Scheduled" | "Resolved";
  telemetryLogId: string;
}

interface CommissioningChecklistItem {
  id: string;
  category: LocalizedText;
  parameter: LocalizedText;
  standard: LocalizedText;
  measured: LocalizedText;
  passed: boolean;
}

interface CommissioningDoc {
  id: string;
  project: string;
  salesOrder: string;
  customerName: string;
  siteLocation: string;
  serialNo: string;
  engineer: string;
  date: string;
  solarVocV: number;
  pullDownMin: number;
  targetTempC: number;
  achievedTempC: number;
  iotVerified: boolean;
  customerPic: LocalizedText;
  state: CommissioningState;
  items: CommissioningChecklistItem[];
}

interface EmployeeRecord {
  id: string;
  name: string;
  department: LocalizedText;
  costCenter: string;
  designation: string;
  statusPtkp: LocalizedText;
  baseIdr: number;
  allowanceIdr: number;
  grossIdr: number;
  bpjsCompanyIdr: number;
  deductionsIdr: number;
}

const DIVISIONS: {
  id: DivisionId;
  cc: string;
  workspace: LocalizedText;
  label: LocalizedText;
  headcount: number;
  icon: typeof ShieldCheck;
  defaultRole: RoleId;
}[] = [
  {
    id: "cc01",
    cc: "CC-01",
    workspace: { id: "SuryaBeku Direksi & QA", en: "SuryaBeku Executive & QA" },
    label: { id: "Direksi & QA/QC", en: "Executive & QA/QC" },
    headcount: 2,
    icon: ShieldCheck,
    defaultRole: "Director SBRN",
  },
  {
    id: "cc06",
    cc: "CC-06",
    workspace: { id: "SuryaBeku Manufacturing", en: "SuryaBeku Manufacturing" },
    label: { id: "Manufaktur & 7 BOM", en: "Manufacturing & 7 BOMs" },
    headcount: 4,
    icon: Factory,
    defaultRole: "Manufacturing Manager",
  },
  {
    id: "cc05",
    cc: "CC-05",
    workspace: { id: "SuryaBeku Warehouse", en: "SuryaBeku Warehouse" },
    label: { id: "Gudang & Serial No", en: "Warehouse & Serial No" },
    headcount: 2,
    icon: Warehouse,
    defaultRole: "Stock Manager",
  },
  {
    id: "cc04",
    cc: "CC-04",
    workspace: { id: "SuryaBeku Purchasing", en: "SuryaBeku Purchasing" },
    label: { id: "Pembelian & Impor", en: "Purchasing & Import" },
    headcount: 1,
    icon: ShoppingCart,
    defaultRole: "Purchase Manager",
  },
  {
    id: "cc07",
    cc: "CC-07",
    workspace: { id: "SuryaBeku Sales & CRM", en: "SuryaBeku Sales & CRM" },
    label: { id: "Sales B2B/B2G & CRM", en: "Sales B2B/B2G & CRM" },
    headcount: 2,
    icon: TrendingUp,
    defaultRole: "Sales Manager",
  },
  {
    id: "cc08",
    cc: "CC-08",
    workspace: { id: "SuryaBeku Field & IoT", en: "SuryaBeku Field & IoT" },
    label: { id: "Field & Telemetri IoT", en: "Field & IoT Telemetry" },
    headcount: 2,
    icon: Radio,
    defaultRole: "Field IoT Engineer SBRN",
  },
  {
    id: "cc03",
    cc: "CC-03",
    workspace: { id: "SuryaBeku Finance & Tax", en: "SuryaBeku Finance & Tax" },
    label: { id: "Keuangan & Pajak UMKM", en: "Finance & MSME Tax" },
    headcount: 2,
    icon: Receipt,
    defaultRole: "Accounts Manager",
  },
  {
    id: "cc02",
    cc: "CC-02",
    workspace: { id: "SuryaBeku HR & GA", en: "SuryaBeku HR & GA" },
    label: { id: "HR & Payroll (16 SDM)", en: "HR & Payroll (16 Staff)" },
    headcount: 1,
    icon: Users,
    defaultRole: "HR Manager",
  },
];

const ROLE_OPTIONS: { role: RoleId; user: string; empId: string; division: string }[] = [
  { role: "Director SBRN", user: "Ir. Baskoro Adi Nugroho", empId: "SB-EMP-001", division: "CC-01" },
  { role: "QA Inspector SBRN", user: "Ratih Kusuma Wardhani", empId: "SB-EMP-002", division: "CC-01" },
  { role: "Manufacturing Manager", user: "Eko Wahyudi, S.T.", empId: "SB-EMP-009", division: "CC-06" },
  { role: "Stock Manager", user: "Bagus Prasetyo", empId: "SB-EMP-007", division: "CC-05" },
  { role: "Purchase Manager", user: "Teguh Santoso", empId: "SB-EMP-006", division: "CC-04" },
  { role: "Sales Manager", user: "Aditya Pratama, S.Kom.", empId: "SB-EMP-013", division: "CC-07" },
  { role: "Field IoT Engineer SBRN", user: "Yoga Permana, S.T.", empId: "SB-EMP-015", division: "CC-08" },
  { role: "Accounts Manager", user: "Hendrawan Putra, S.E., BKP", empId: "SB-EMP-004", division: "CC-03" },
  { role: "HR Manager", user: "Citra Dewi Anggraini", empId: "SB-EMP-003", division: "CC-02" },
];

const INITIAL_POS: PurchaseOrderDoc[] = [
  {
    id: "PUR-ORD-2026-001",
    date: "2026-03-02",
    supplierCode: "SUP-002",
    supplierName: "GloryPower Battery HK Ltd.",
    currency: "USD -> IDR",
    itemsSummary: "80× RM-BATT-LFP24100 + 10× RM-BMS-8S100A",
    amountIdr: 62450000,
    workflowState: "Pending Director Approval",
    quarantineRequired: true,
    landedCostIdr: 4120000,
  },
  {
    id: "PUR-ORD-2026-002",
    date: "2026-03-08",
    supplierCode: "SUP-001",
    supplierName: "Shenzhen CoolTech Refrigeration Co., Ltd.",
    currency: "USD -> IDR",
    itemsSummary: "10× RM-COMP-DC24 + 2× RM-COMP-BLDC48",
    amountIdr: 35100000,
    workflowState: "Pending Director Approval",
    quarantineRequired: false,
    landedCostIdr: 2680000,
  },
  {
    id: "PUR-ORD-2026-003",
    date: "2026-03-11",
    supplierCode: "SUP-004",
    supplierName: "CV DigiPart Elektronika Surabaya",
    currency: "IDR",
    itemsSummary: "20× RM-MCU-ESP32S3 + 30× RM-SENS-TEMP2",
    amountIdr: 11150000,
    workflowState: "Approved",
    quarantineRequired: false,
  },
];

const INITIAL_CELL_READINGS: BatteryCellReading[] = [
  { cellSerial: "LFP2603-HK-001", voltageV: 3.292, irMohm: 0.31, capacityAh: 101.4, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-002", voltageV: 3.290, irMohm: 0.32, capacityAh: 101.1, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-003", voltageV: 3.289, irMohm: 0.31, capacityAh: 100.8, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-004", voltageV: 3.294, irMohm: 0.33, capacityAh: 101.6, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-005", voltageV: 3.291, irMohm: 0.32, capacityAh: 101.2, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-006", voltageV: 3.288, irMohm: 0.34, capacityAh: 100.5, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-007", voltageV: 3.293, irMohm: 0.31, capacityAh: 101.5, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-008", voltageV: 3.290, irMohm: 0.32, capacityAh: 101.0, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-009", voltageV: 3.291, irMohm: 0.33, capacityAh: 100.9, passFail: "Pass" },
  { cellSerial: "LFP2603-HK-010", voltageV: 3.292, irMohm: 0.31, capacityAh: 101.3, passFail: "Pass" },
];

const BOMS: BomItem[] = [
  {
    sku: "FG-CBX-120S",
    bomId: "BOM-FG-CBX-120S-001",
    name: "SuryaBox 120L Solar Portable Cold Box",
    level: "Finished Good (Level 2)",
    tkdnPct: 42.8,
    warrantyDays: 730,
    routingCode: "RT-FG-CBX120",
    operationsCostIdr: 947500,
    materialCostIdr: 13427500,
    totalHppIdr: 14375000,
    sellingPriceIdr: 21500000,
    workstation: "WS-FAB-METAL -> WS-REFRIG-VAC -> WS-QC-THERMAL",
    lines: [
      { code: "SA-COND-UNIT24", name: { id: "Unit Kondensasi DC 24V Terpadu", en: "Integrated 24V DC Condensing Unit" }, qty: 1, uom: "Nos", unitCostIdr: 3400000, isSubAssembly: true },
      { code: "SA-BATT-24V100", name: { id: "Modul Baterai LiFePO4 24V 100Ah (2,56 kWh)", en: "LiFePO4 24V 100Ah Battery Module (2.56 kWh)" }, qty: 1, uom: "Nos", unitCostIdr: 6600000, isSubAssembly: true },
      { code: "SA-IOT-CTRL01", name: { id: "SuryaBeku IoT Cold-Chain Telemetry Controller v2", en: "SuryaBeku IoT Cold-Chain Telemetry Controller v2" }, qty: 1, uom: "Nos", unitCostIdr: 900000, isSubAssembly: true },
      { code: "RM-SOLAR-150W", name: { id: "Panel Surya Monocrystalline 150Wp Portable", en: "Portable Monocrystalline Solar Panel 150Wp" }, qty: 1, uom: "Nos", unitCostIdr: 620000 },
      { code: "RM-MPPT-40A", name: { id: "Solar Charge Controller MPPT 40A 12V/24V", en: "Solar Charge Controller MPPT 40A 12V/24V" }, qty: 1, uom: "Nos", unitCostIdr: 950000 },
      { code: "RM-INS-PU50", name: { id: "Panel Insulasi Polyurethane (PU) Sandwich 50mm", en: "50mm Polyurethane (PU) Sandwich Insulation Panel" }, qty: 1.5, uom: "m²", unitCostIdr: 285000 },
      { code: "RM-ALU-SHEET", name: { id: "Plat Aluminium Marine-Grade 5052 1.5mm", en: "Marine-Grade 5052 1.5mm Aluminum Sheet" }, qty: 1.5, uom: "m²", unitCostIdr: 240000 },
      { code: "RM-ELEC-HARNESS", name: { id: "Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65", en: "6mm² PV Solar Cable, MC4 Connectors, DC MCB & IP65 Box" }, qty: 0.5, uom: "Set", unitCostIdr: 340000 },
    ],
  },
  {
    sku: "FG-CBX-250M",
    bomId: "BOM-FG-CBX-250M-001",
    name: "SuryaBox 250L Marine Fisher Cold Chest",
    level: "Finished Good (Level 2)",
    tkdnPct: 41.2,
    warrantyDays: 730,
    routingCode: "RT-FG-CBX250",
    operationsCostIdr: 1125000,
    materialCostIdr: 16220000,
    totalHppIdr: 17345000,
    sellingPriceIdr: 27500000,
    workstation: "WS-FAB-METAL -> WS-REFRIG-VAC -> WS-QC-THERMAL",
    lines: [
      { code: "SA-COND-UNIT24", name: { id: "Unit Kondensasi DC 24V Terpadu", en: "Integrated 24V DC Condensing Unit" }, qty: 1, uom: "Nos", unitCostIdr: 3400000, isSubAssembly: true },
      { code: "SA-BATT-24V100", name: { id: "Modul Baterai LiFePO4 24V 100Ah (2,56 kWh)", en: "LiFePO4 24V 100Ah Battery Module (2.56 kWh)" }, qty: 1, uom: "Nos", unitCostIdr: 6600000, isSubAssembly: true },
      { code: "SA-IOT-CTRL01", name: { id: "SuryaBeku IoT Cold-Chain Telemetry Controller v2", en: "SuryaBeku IoT Cold-Chain Telemetry Controller v2" }, qty: 1, uom: "Nos", unitCostIdr: 900000, isSubAssembly: true },
      { code: "RM-SOLAR-150W", name: { id: "Panel Surya Monocrystalline 150Wp Portable", en: "Portable Monocrystalline Solar Panel 150Wp" }, qty: 2, uom: "Nos", unitCostIdr: 620000 },
      { code: "RM-MPPT-40A", name: { id: "Solar Charge Controller MPPT 40A 12V/24V", en: "Solar Charge Controller MPPT 40A 12V/24V" }, qty: 1, uom: "Nos", unitCostIdr: 950000 },
      { code: "RM-INS-PU50", name: { id: "Panel Insulasi Polyurethane (PU) Sandwich 50mm", en: "50mm Polyurethane (PU) Sandwich Insulation Panel" }, qty: 6, uom: "m²", unitCostIdr: 285000 },
      { code: "RM-ALU-SHEET", name: { id: "Plat Aluminium Marine-Grade 5052 1.5mm", en: "Marine-Grade 5052 1.5mm Aluminum Sheet" }, qty: 4.5, uom: "m²", unitCostIdr: 240000 },
      { code: "RM-ELEC-HARNESS", name: { id: "Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65", en: "6mm² PV Solar Cable, MC4 Connectors, DC MCB & IP65 Box" }, qty: 1, uom: "Set", unitCostIdr: 340000 },
    ],
  },
  {
    sku: "FG-CRM-10M3",
    bomId: "BOM-FG-CRM-10M3-001",
    name: "SuryaRoom 10m³ Off-Grid Modular Cold Room",
    level: "Finished Good (Level 2)",
    tkdnPct: 38.5,
    warrantyDays: 1095,
    routingCode: "RT-FG-CRM10",
    operationsCostIdr: 2025000,
    materialCostIdr: 66340000,
    totalHppIdr: 68365000,
    sellingPriceIdr: 105000000,
    workstation: "WS-FAB-METAL -> WS-REFRIG-VAC -> WS-QC-THERMAL",
    lines: [
      { code: "SA-BATT-24V100", name: { id: "Modul Baterai LiFePO4 24V 100Ah (4× Bank 48V 200Ah)", en: "LiFePO4 24V 100Ah Battery Module (4× 48V 200Ah Bank)" }, qty: 4, uom: "Nos", unitCostIdr: 6600000, isSubAssembly: true },
      { code: "SA-IOT-CTRL01", name: { id: "SuryaBeku IoT Cold-Chain Telemetry Controller v2", en: "SuryaBeku IoT Cold-Chain Telemetry Controller v2" }, qty: 1, uom: "Nos", unitCostIdr: 900000, isSubAssembly: true },
      { code: "RM-COMP-BLDC48", name: { id: "Kompresor Inverter BLDC 48V 1.5HP R290", en: "BLDC 48V 1.5HP R290 Inverter Compressor" }, qty: 1, uom: "Nos", unitCostIdr: 6800000 },
      { code: "RM-EVAP-COIL", name: { id: "Evaporator Copper Coil & Roll-Bond Plate", en: "Evaporator Copper Coil & Roll-Bond Plate" }, qty: 2, uom: "Nos", unitCostIdr: 520000 },
      { code: "RM-COND-FAN", name: { id: "Kondensor Finned Tube + Kipas Axial DC 24V", en: "Finned Tube Condenser + 24V DC Axial Fan" }, qty: 2, uom: "Nos", unitCostIdr: 460000 },
      { code: "RM-REF-R290", name: { id: "Refrigeran Hidrokarbon R290/R600a Food-Grade", en: "Food-Grade Hydrocarbon Refrigerant R290/R600a" }, qty: 2, uom: "Kg", unitCostIdr: 185000 },
      { code: "RM-SOLAR-450W", name: { id: "Panel Surya Monocrystalline 450Wp Half-Cell (2,7 kWp)", en: "Monocrystalline Solar Panel 450Wp Half-Cell (2.7 kWp)" }, qty: 6, uom: "Nos", unitCostIdr: 1450000 },
      { code: "RM-MPPT-60A48V", name: { id: "Hybrid Solar MPPT Inverter Controller 48V 60A", en: "Hybrid Solar MPPT Inverter Controller 48V 60A" }, qty: 1, uom: "Nos", unitCostIdr: 3850000 },
      { code: "RM-INS-PU100", name: { id: "Panel Insulasi Polyurethane (PU) Cam-Lock 100mm", en: "100mm Cam-Lock Polyurethane (PU) Insulation Panel" }, qty: 32, uom: "m²", unitCostIdr: 440000 },
      { code: "RM-ALU-SHEET", name: { id: "Plat Aluminium Marine-Grade 5052 1.5mm", en: "Marine-Grade 5052 1.5mm Aluminum Sheet" }, qty: 8, uom: "m²", unitCostIdr: 240000 },
      { code: "RM-ELEC-HARNESS", name: { id: "Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65", en: "6mm² PV Solar Cable, MC4 Connectors, DC MCB & IP65 Box" }, qty: 4, uom: "Set", unitCostIdr: 340000 },
    ],
  },
  {
    sku: "FG-IOT-KIT01",
    bomId: "BOM-FG-IOT-KIT01-001",
    name: "SuryaSense Cold-Chain IoT Retrofit Kit",
    level: "Finished Good (Level 2)",
    tkdnPct: 52.0,
    warrantyDays: 365,
    routingCode: "RT-SA-IOT",
    operationsCostIdr: 90000,
    materialCostIdr: 1235000,
    totalHppIdr: 1325000,
    sellingPriceIdr: 2950000,
    workstation: "WS-IOT-CALIB",
    lines: [
      { code: "SA-IOT-CTRL01", name: { id: "SuryaBeku IoT Cold-Chain Telemetry Controller v2", en: "SuryaBeku IoT Cold-Chain Telemetry Controller v2" }, qty: 1, uom: "Nos", unitCostIdr: 900000, isSubAssembly: true },
      { code: "RM-SENS-TEMP2", name: { id: "Sensor Suhu & Kelembaban Industri PT100/SHT35 (Cadangan)", en: "Industrial PT100/SHT35 Temp & Humidity Sensor (Spare)" }, qty: 1, uom: "Nos", unitCostIdr: 165000 },
      { code: "RM-ELEC-HARNESS", name: { id: "Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65", en: "6mm² PV Solar Cable, MC4 Connectors, DC MCB & IP65 Box" }, qty: 0.5, uom: "Set", unitCostIdr: 340000 },
    ],
  },
  {
    sku: "SA-BATT-24V100",
    bomId: "BOM-SA-BATT-24V100-001",
    name: "Modul Baterai LiFePO4 24V 100Ah (2,56 kWh)",
    level: "Sub-Assembly (Level 1)",
    tkdnPct: null,
    warrantyDays: 730,
    routingCode: "RT-SA-BATT",
    operationsCostIdr: 185000,
    materialCostIdr: 6415000,
    totalHppIdr: 6600000,
    sellingPriceIdr: null,
    workstation: "WS-BMS-ELEC",
    lines: [
      { code: "RM-BATT-LFP24100", name: { id: "Sel Baterai LiFePO4 Prismatic 3.2V 100Ah Grade-A", en: "Grade-A Prismatic LiFePO4 Battery Cell 3.2V 100Ah" }, qty: 8, uom: "Nos", unitCostIdr: 720000 },
      { code: "RM-BMS-8S100A", name: { id: "Smart BMS 8S 24V 100A UART/RS485", en: "Smart BMS 8S 24V 100A UART/RS485" }, qty: 1, uom: "Nos", unitCostIdr: 485000 },
      { code: "RM-ELEC-HARNESS", name: { id: "Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65", en: "6mm² PV Solar Cable, MC4 Connectors, DC MCB & IP65 Box" }, qty: 0.5, uom: "Set", unitCostIdr: 340000 },
    ],
  },
  {
    sku: "SA-IOT-CTRL01",
    bomId: "BOM-SA-IOT-CTRL01-001",
    name: "SuryaBeku IoT Cold-Chain Telemetry Controller v2",
    level: "Sub-Assembly (Level 1)",
    tkdnPct: null,
    warrantyDays: 365,
    routingCode: "RT-SA-IOT",
    operationsCostIdr: 90000,
    materialCostIdr: 810000,
    totalHppIdr: 900000,
    sellingPriceIdr: null,
    workstation: "WS-IOT-CALIB",
    lines: [
      { code: "RM-MCU-ESP32S3", name: { id: "Modul Mikrokontroler ESP32-S3 + LoRa/4G Cat-1", en: "ESP32-S3 + LoRa/4G Cat-1 Microcontroller Module" }, qty: 1, uom: "Nos", unitCostIdr: 310000 },
      { code: "RM-SENS-TEMP2", name: { id: "Sensor Suhu & Kelembaban Industri PT100/SHT35", en: "Industrial PT100/SHT35 Temp & Humidity Sensor" }, qty: 2, uom: "Nos", unitCostIdr: 165000 },
      { code: "RM-ELEC-HARNESS", name: { id: "Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65", en: "6mm² PV Solar Cable, MC4 Connectors, DC MCB & IP65 Box" }, qty: 0.5, uom: "Set", unitCostIdr: 340000 },
    ],
  },
  {
    sku: "SA-COND-UNIT24",
    bomId: "BOM-SA-COND-UNIT24-001",
    name: "Unit Kondensasi DC 24V Terpadu",
    level: "Sub-Assembly (Level 1)",
    tkdnPct: null,
    warrantyDays: 730,
    routingCode: "RT-SA-COND",
    operationsCostIdr: 177500,
    materialCostIdr: 3222500,
    totalHppIdr: 3400000,
    sellingPriceIdr: null,
    workstation: "WS-REFRIG-VAC",
    lines: [
      { code: "RM-COMP-DC24", name: { id: "Kompresor DC Brushless 24V R600a/R290", en: "24V Brushless DC Compressor R600a/R290" }, qty: 1, uom: "Nos", unitCostIdr: 2150000 },
      { code: "RM-EVAP-COIL", name: { id: "Evaporator Copper Coil & Roll-Bond Plate", en: "Evaporator Copper Coil & Roll-Bond Plate" }, qty: 1, uom: "Nos", unitCostIdr: 520000 },
      { code: "RM-COND-FAN", name: { id: "Kondensor Finned Tube + Kipas Axial DC 24V", en: "Finned Tube Condenser + 24V DC Axial Fan" }, qty: 1, uom: "Nos", unitCostIdr: 460000 },
      { code: "RM-REF-R290", name: { id: "Refrigeran Hidrokarbon R290/R600a Food-Grade", en: "Food-Grade Hydrocarbon Refrigerant R290/R600a" }, qty: 0.5, uom: "Kg", unitCostIdr: 185000 },
    ],
  },
];

const WORKSTATIONS = [
  { code: "WS-FAB-METAL", name: { id: "Meja Fabrikasi Metal & Insulasi PU", en: "Metal Fabrication & PU Insulation Bench" }, location: "PIER Blok A", rateIdr: 120000, capPerDay: 4 },
  { code: "WS-BMS-ELEC", name: { id: "Stasiun Perakitan Baterai LiFePO4 & BMS", en: "LiFePO4 Battery & BMS Assembly Station" }, location: "PIER Blok B", rateIdr: 110000, capPerDay: 6 },
  { code: "WS-REFRIG-VAC", name: { id: "Stasiun Pemipaan, Vakum & Charging R290", en: "Piping, Vacuum & R290 Charging Station" }, location: "PIER Blok B", rateIdr: 115000, capPerDay: 4 },
  { code: "WS-IOT-CALIB", name: { id: "Lab Kalibrasi IoT, Firmware & Telemetri", en: "IoT, Firmware & Telemetry Calibration Lab" }, location: "Sidoarjo / PIER", rateIdr: 90000, capPerDay: 10 },
  { code: "WS-QC-THERMAL", name: { id: "Ruang Uji Beban Termal & Burn-In 24 Jam", en: "24-Hour Thermal Load & Burn-In Test Chamber" }, location: "PIER Blok C", rateIdr: 100000, capPerDay: 4 },
];

const INITIAL_WORK_ORDERS: WorkOrderDoc[] = [
  {
    id: "MFG-WO-2026-001",
    itemCode: "SA-BATT-24V100",
    itemName: { id: "Modul Baterai LiFePO4 24V 100Ah", en: "LiFePO4 24V 100Ah Battery Module" },
    bomId: "BOM-SA-BATT-24V100-001",
    qty: 4,
    salesOrderRef: { id: "SAL-ORD-2026-002", en: "SAL-ORD-2026-002" },
    workstation: "WS-BMS-ELEC",
    state: "Completed",
    thermalTempC: 26.4,
    totalCostIdr: 26400000,
  },
  {
    id: "MFG-WO-2026-002",
    itemCode: "FG-CBX-250M",
    itemName: { id: "SuryaBox 250L Marine Fisher Cold Chest", en: "SuryaBox 250L Marine Fisher Cold Chest" },
    bomId: "BOM-FG-CBX-250M-001",
    qty: 2,
    salesOrderRef: { id: "SAL-ORD-2026-001", en: "SAL-ORD-2026-001" },
    workstation: "WS-QC-THERMAL",
    state: "QC Pending",
    thermalTempC: -18.2,
    totalCostIdr: 34690000,
  },
  {
    id: "MFG-WO-2026-003",
    itemCode: "FG-CRM-10M3",
    itemName: { id: "SuryaRoom 10m³ Off-Grid Modular Cold Room", en: "SuryaRoom 10m³ Off-Grid Modular Cold Room" },
    bomId: "BOM-FG-CRM-10M3-001",
    qty: 1,
    salesOrderRef: { id: "SAL-ORD-2026-002", en: "SAL-ORD-2026-002" },
    workstation: "WS-REFRIG-VAC",
    state: "Released",
    thermalTempC: null,
    totalCostIdr: 68365000,
  },
  {
    id: "MFG-WO-2026-004",
    itemCode: "FG-CBX-120S",
    itemName: { id: "SuryaBox 120L Solar Portable Cold Box", en: "SuryaBox 120L Solar Portable Cold Box" },
    bomId: "BOM-FG-CBX-120S-001",
    qty: 2,
    salesOrderRef: { id: "Buffer Stok PIER", en: "PIER Buffer Stock" },
    workstation: "WS-FAB-METAL",
    state: "Draft",
    thermalTempC: null,
    totalCostIdr: 28750000,
  },
];

const WAREHOUSES: WarehouseSummary[] = [
  {
    id: "WH-RM",
    shortName: { id: "Bahan Baku Utama", en: "Main Raw Materials" },
    erpName: { id: "Bahan Baku Utama - SBRN", en: "Main Raw Materials - SBRN" },
    type: "Raw Material",
    totalSkus: 17,
    valuationIdr: 248600000,
    highlight: {
      id: "RM-BATT-LFP24100 (112 Nos) · RM-COMP-DC24 (22 Nos)",
      en: "RM-BATT-LFP24100 (112 Nos) · RM-COMP-DC24 (22 Nos)",
    },
  },
  {
    id: "WH-QC",
    shortName: { id: "Karantina QC", en: "QC Quarantine" },
    erpName: { id: "Komponen Impor & Karantina QC - SBRN", en: "Import Components & QC Quarantine - SBRN" },
    type: "Transit / QC",
    totalSkus: 2,
    valuationIdr: 62450000,
    highlight: {
      id: "Batch LFP-2603-HK80 (80 sel LiFePO4 menunggu release QC)",
      en: "Batch LFP-2603-HK80 (80 LiFePO4 cells awaiting QC release)",
    },
  },
  {
    id: "WH-WIP",
    shortName: { id: "WIP Perakitan", en: "Assembly WIP" },
    erpName: { id: "Work In Progress (WIP) - SBRN", en: "Work In Progress (WIP) - SBRN" },
    type: "WIP",
    totalSkus: 4,
    valuationIdr: 103055000,
    highlight: {
      id: "MFG-WO-2026-002 (2× CBX-250M) & MFG-WO-2026-003 (1× CRM-10M3)",
      en: "MFG-WO-2026-002 (2× CBX-250M) & MFG-WO-2026-003 (1× CRM-10M3)",
    },
  },
  {
    id: "WH-FG",
    shortName: { id: "Barang Jadi", en: "Finished Goods" },
    erpName: { id: "Barang Jadi (Finished Goods) - SBRN", en: "Finished Goods - SBRN" },
    type: "Finished Goods",
    totalSkus: 4,
    valuationIdr: 138450000,
    highlight: {
      id: "Serial No ready: SN-CBX120-2603-001..004, SN-IOT-2603-001..006",
      en: "Serial Nos ready: SN-CBX120-2603-001..004, SN-IOT-2603-001..006",
    },
  },
  {
    id: "WH-FLD",
    shortName: { id: "Gudang Proyek Lapangan", en: "Field Project Warehouse" },
    erpName: { id: "Gudang Proyek Lapangan & Sparepart - SBRN", en: "Field Project & Spare Parts Warehouse - SBRN" },
    type: "Field Service",
    totalSkus: 6,
    valuationIdr: 28400000,
    highlight: {
      id: "Kit proyek Brondong & Batu + spare sensor PT100 / MCB DC",
      en: "Brondong & Batu project kits + spare PT100 sensors / DC MCBs",
    },
  },
  {
    id: "WH-RET",
    shortName: { id: "Retur & Garansi", en: "Returns & Warranty" },
    erpName: { id: "Retur, Garansi & Karantina Reject - SBRN", en: "Returns, Warranty & Reject Quarantine - SBRN" },
    type: "Warranty / Scrap",
    totalSkus: 1,
    valuationIdr: 3400000,
    highlight: {
      id: "1× unit kondensasi klaim servis rutin (dalam evaluasi)",
      en: "1× condensing unit routine service claim (under evaluation)",
    },
  },
];

const STOCK_WATCHLIST = [
  { code: "RM-BATT-LFP24100", name: { id: "Sel LiFePO4 3.2V 100Ah", en: "LiFePO4 Cell 3.2V 100Ah" }, wh: "Main Raw Materials", qty: 112, minQty: 80, uom: "Nos", batch: "LFP-2602-HK120", status: "Aman" as const },
  { code: "RM-COMP-DC24", name: { id: "Kompresor DC Brushless 24V", en: "24V Brushless DC Compressor" }, wh: "Main Raw Materials", qty: 14, minQty: 15, uom: "Nos", batch: "CT-2602-SZ", status: "Reorder" as const },
  { code: "RM-SOLAR-450W", name: { id: "Panel Surya 450Wp Half-Cell", en: "Solar Panel 450Wp Half-Cell" }, wh: "Main Raw Materials", qty: 18, minQty: 10, uom: "Nos", batch: "SEJ-2603-A", status: "Aman" as const },
  { code: "RM-MCU-ESP32S3", name: { id: "ESP32-S3 + LoRa/4G Cat-1", en: "ESP32-S3 + LoRa/4G Cat-1" }, wh: "Main Raw Materials", qty: 26, minQty: 20, uom: "Nos", batch: "DP-2603-11", status: "Aman" as const },
  { code: "RM-INS-PU100", name: { id: "Panel PU Cam-Lock 100mm", en: "100mm Cam-Lock PU Panel" }, wh: "Main Raw Materials", qty: 54, minQty: 60, uom: "m²", batch: "INP-2603-04", status: "Reorder" as const },
];

const INITIAL_SERIALS: SerialRecord[] = [
  {
    serialNo: "SN-CBX250-2603-001",
    itemCode: "FG-CBX-250M",
    itemName: "SuryaBox 250L Marine Fisher Cold Chest",
    customerCode: "CUST-001",
    customerName: "Koperasi Nelayan Mina Bahari Brondong",
    iotDeviceId: "SB-IOT-2603-001",
    commissioningStatus: "Commissioned",
    commissioningDate: "2026-03-24",
    warrantyDays: 730,
    warrantyExpiry: "2028-03-24",
    lastTempC: -18.4,
    lastTelemetryAt: "2026-03-28 14:15 WIB",
    batterySocPct: 86,
  },
  {
    serialNo: "SN-CBX250-2603-002",
    itemCode: "FG-CBX-250M",
    itemName: "SuryaBox 250L Marine Fisher Cold Chest",
    customerCode: "CUST-001",
    customerName: "Koperasi Nelayan Mina Bahari Brondong",
    iotDeviceId: "SB-IOT-2603-002",
    commissioningStatus: "Commissioned",
    commissioningDate: "2026-03-24",
    warrantyDays: 730,
    warrantyExpiry: "2028-03-24",
    lastTempC: -17.9,
    lastTelemetryAt: "2026-03-28 14:18 WIB",
    batterySocPct: 82,
  },
  {
    serialNo: "SN-CRM10-2603-001",
    itemCode: "FG-CRM-10M3",
    itemName: "SuryaRoom 10m³ Off-Grid Modular Cold Room",
    customerCode: "CUST-003",
    customerName: "PT Agro Horti Batu Lestari",
    iotDeviceId: "SB-IOT-2603-003",
    commissioningStatus: "In Transit",
    commissioningDate: null,
    warrantyDays: 1095,
    warrantyExpiry: null,
    lastTempC: 2.1,
    lastTelemetryAt: "2026-03-28 13:50 WIB",
    batterySocPct: 94,
  },
  {
    serialNo: "SN-CBX120-2603-001",
    itemCode: "FG-CBX-120S",
    itemName: "SuryaBox 120L Solar Portable Cold Box",
    customerCode: "CUST-002",
    customerName: "KUD Sumber Laut Muncar",
    iotDeviceId: "SB-IOT-2603-004",
    commissioningStatus: "Commissioned",
    commissioningDate: "2026-03-19",
    warrantyDays: 730,
    warrantyExpiry: "2028-03-19",
    lastTempC: -16.2,
    lastTelemetryAt: "2026-03-28 14:10 WIB",
    batterySocPct: 74,
  },
  {
    serialNo: "SN-IOT-2603-005",
    itemCode: "FG-IOT-KIT01",
    itemName: "SuryaSense Cold-Chain IoT Retrofit Kit",
    customerCode: "CUST-006",
    customerName: "PT Rantai Dingin Nusantara Logistik",
    iotDeviceId: "SB-IOT-2603-005",
    commissioningStatus: "Commissioned",
    commissioningDate: "2026-03-12",
    warrantyDays: 365,
    warrantyExpiry: "2027-03-12",
    lastTempC: -19.1,
    lastTelemetryAt: "2026-03-28 14:19 WIB",
    batterySocPct: 91,
  },
];

const SUPPLIERS: SupplierItem[] = [
  {
    code: "SUP-001",
    name: "Shenzhen CoolTech Refrigeration Co., Ltd.",
    group: { id: "Impor Komponen", en: "Import Components" },
    origin: { id: "Shenzhen, Tiongkok", en: "Shenzhen, China" },
    items: { id: "Kompresor DC 24V & BLDC 48V", en: "24V DC & 48V BLDC Compressors" },
    terms: { id: "TT 30% DP / 70% BL (USD->IDR)", en: "TT 30% DP / 70% BL (USD->IDR)" },
    leadDays: 28,
  },
  {
    code: "SUP-002",
    name: "GloryPower Battery HK Ltd.",
    group: { id: "Impor Komponen", en: "Import Components" },
    origin: { id: "Hong Kong", en: "Hong Kong" },
    items: { id: "Sel LiFePO4 3.2V 100Ah & Smart BMS 8S", en: "LiFePO4 3.2V 100Ah Cells & Smart BMS 8S" },
    terms: { id: "TT 50% DP / 50% BL (USD->IDR)", en: "TT 50% DP / 50% BL (USD->IDR)" },
    leadDays: 21,
  },
  {
    code: "SUP-003",
    name: "PT Surya Energi Jatim",
    group: { id: "Distributor Lokal", en: "Local Distributor" },
    origin: { id: "Surabaya, Jatim", en: "Surabaya, East Java" },
    items: { id: "Panel Surya 150Wp/450Wp & MPPT", en: "150Wp/450Wp Solar Panels & MPPT" },
    terms: { id: "Net 30 Hari (IDR)", en: "Net 30 Days (IDR)" },
    leadDays: 5,
  },
  {
    code: "SUP-004",
    name: "CV DigiPart Elektronika Surabaya",
    group: { id: "Distributor Lokal", en: "Local Distributor" },
    origin: { id: "Surabaya, Jatim", en: "Surabaya, East Java" },
    items: { id: "ESP32-S3, Sensor PT100, Kabel PV & Box IP65", en: "ESP32-S3, PT100 Sensors, PV Cable & IP65 Box" },
    terms: { id: "Net 14 Hari (IDR)", en: "Net 14 Days (IDR)" },
    leadDays: 3,
  },
  {
    code: "SUP-005",
    name: "PT Insulasi Nusantara Prima",
    group: { id: "Manufaktur Lokal", en: "Local Manufacturer" },
    origin: { id: "Gresik, Jatim", en: "Gresik, East Java" },
    items: { id: "Panel Sandwich PU 50mm & Cam-Lock 100mm", en: "50mm PU Sandwich & 100mm Cam-Lock Panels" },
    terms: { id: "Net 30 Hari (IDR)", en: "Net 30 Days (IDR)" },
    leadDays: 7,
  },
  {
    code: "SUP-006",
    name: "PT Logam Mandiri Pasuruan",
    group: { id: "Manufaktur Lokal", en: "Local Manufacturer" },
    origin: { id: "Pasuruan, Jatim", en: "Pasuruan, East Java" },
    items: { id: "Plat Aluminium Marine-Grade 5052", en: "Marine-Grade 5052 Aluminum Sheet" },
    terms: { id: "Net 14 Hari (IDR)", en: "Net 14 Days (IDR)" },
    leadDays: 4,
  },
  {
    code: "SUP-007",
    name: "CV Teknik Dingin Sentosa",
    group: { id: "Distributor Lokal", en: "Local Distributor" },
    origin: { id: "Sidoarjo, Jatim", en: "Sidoarjo, East Java" },
    items: { id: "Evaporator, Kondensor DC, Refrigeran R290", en: "Evaporator, DC Condenser, R290 Refrigerant" },
    terms: { id: "Cash / Net 7 Hari (IDR)", en: "Cash / Net 7 Days (IDR)" },
    leadDays: 2,
  },
];

const CUSTOMERS: CustomerItem[] = [
  { code: "CUST-001", name: "Koperasi Nelayan Mina Bahari Brondong", group: { id: "Koperasi Nelayan", en: "Fishermen Cooperative" }, city: { id: "Lamongan, Jatim", en: "Lamongan, East Java" }, products: "FG-CBX-250M, FG-CRM-10M3, SRV-AMC-IOT", terms: { id: "Net 30 Hari", en: "Net 30 Days" }, creditLimitIdr: 150000000 },
  { code: "CUST-002", name: "KUD Sumber Laut Muncar", group: { id: "Koperasi Nelayan", en: "Fishermen Cooperative" }, city: { id: "Banyuwangi, Jatim", en: "Banyuwangi, East Java" }, products: "FG-CBX-120S, FG-CBX-250M, SRV-CAL-FIELD", terms: { id: "Net 30 Hari", en: "Net 30 Days" }, creditLimitIdr: 100000000 },
  { code: "CUST-003", name: "PT Agro Horti Batu Lestari", group: { id: "Agribisnis & Hortikultura", en: "Agribusiness & Horticulture" }, city: { id: "Kota Batu, Jatim", en: "Batu City, East Java" }, products: "FG-CRM-10M3, SRV-INST-CRM, SRV-AMC-IOT", terms: { id: "30% DP, Net 30", en: "30% DP, Net 30" }, creditLimitIdr: 200000000 },
  { code: "CUST-004", name: "CV Segar Tani Dieng", group: { id: "Agribisnis & Hortikultura", en: "Agribusiness & Horticulture" }, city: { id: "Wonosobo, Jateng", en: "Wonosobo, Central Java" }, products: "FG-CBX-120S, FG-IOT-KIT01", terms: { id: "Net 14 Hari", en: "Net 14 Days" }, creditLimitIdr: 75000000 },
  { code: "CUST-005", name: "Dinas Kelautan & Perikanan Prov. Jawa Timur", group: { id: "Instansi Pemerintah (B2G)", en: "Government Agency (B2G)" }, city: { id: "Surabaya, Jatim", en: "Surabaya, East Java" }, products: "FG-CRM-10M3, FG-CBX-250M, SRV-INST-CRM", terms: { id: "SP2D Net 45", en: "SP2D Net 45" }, creditLimitIdr: 500000000 },
  { code: "CUST-006", name: "PT Rantai Dingin Nusantara Logistik", group: { id: "Logistik Rantai Dingin", en: "Cold-Chain Logistics" }, city: { id: "Makassar, Sulsel", en: "Makassar, South Sulawesi" }, products: "FG-IOT-KIT01, FG-CBX-120S, SRV-AMC-IOT", terms: { id: "Net 30 Hari", en: "Net 30 Days" }, creditLimitIdr: 180000000 },
  { code: "CUST-007", name: "Koperasi Susu Sapi Perah Pujon Makmur", group: { id: "Agribisnis & Hortikultura", en: "Agribusiness & Horticulture" }, city: { id: "Kab. Malang, Jatim", en: "Malang Regency, East Java" }, products: "FG-CBX-120S, SRV-CAL-FIELD", terms: { id: "Net 14 Hari", en: "Net 14 Days" }, creditLimitIdr: 60000000 },
];

const INITIAL_DEALS: CrmDeal[] = [
  {
    id: "SAL-ORD-2026-001",
    customerCode: "CUST-001",
    customerName: "Koperasi Nelayan Mina Bahari Brondong",
    channel: { id: "B2B Koperasi Nelayan", en: "B2B Fishermen Cooperative" },
    stage: "Sales Order",
    items: "2× FG-CBX-250M + 1× SRV-AMC-IOT",
    revenueIdr: 59800000,
    hppIdr: 34690000,
    contractRef: "SPK-MNB-2026/03",
    requiresCommissioning: true,
  },
  {
    id: "SAL-ORD-2026-002",
    customerCode: "CUST-003",
    customerName: "PT Agro Horti Batu Lestari",
    channel: { id: "B2B Agribisnis", en: "B2B Agribusiness" },
    stage: "Sales Order",
    items: "1× FG-CRM-10M3 + 1× SRV-INST-CRM",
    revenueIdr: 117500000,
    hppIdr: 68365000,
    contractRef: "PO-AHB-2026-09",
    requiresCommissioning: true,
  },
  {
    id: "CRM-QTN-2026-008",
    customerCode: "CUST-005",
    customerName: "Dinas Kelautan & Perikanan Prov. Jawa Timur",
    channel: { id: "B2G e-Katalog / Tender", en: "B2G e-Catalog / Tender" },
    stage: "Quotation",
    items: "2× FG-CRM-10M3 + 4× FG-CBX-250M + 2× SRV-INST-CRM",
    revenueIdr: 345000000,
    hppIdr: 206110000,
    contractRef: "e-Katalog TKDN 38.5%–41.2%",
    requiresCommissioning: true,
  },
  {
    id: "CRM-OPP-2026-014",
    customerCode: "CUST-006",
    customerName: "PT Rantai Dingin Nusantara Logistik",
    channel: { id: "Logistik Rantai Dingin", en: "Cold-Chain Logistics" },
    stage: "Opportunity",
    items: "10× FG-IOT-KIT01 + 2× SRV-AMC-IOT",
    revenueIdr: 39100000,
    hppIdr: 13250000,
    contractRef: "RFQ-RDNL-MKS-04",
    requiresCommissioning: false,
  },
];

const INITIAL_TELEMETRY: TelemetryLog[] = [
  {
    id: "IOT-LOG-2026-00104",
    loggedAt: "2026-03-28 14:15:02",
    serialNo: "SN-CBX250-2603-001",
    itemCode: "FG-CBX-250M",
    customerName: "Koperasi Nelayan Mina Bahari Brondong",
    deviceId: "SB-IOT-2603-001",
    chamberTempC: -18.4,
    ambientTempC: 32.1,
    batterySocPct: 86,
    solarWatt: 245,
    compressorStatus: "Running",
    alertLevel: "Normal",
    gpsCoords: "-6.8894,112.2831",
    linkedIssue: null,
    remarks: {
      id: "Operasi normal pelabuhan Brondong · MPPT charging optimal",
      en: "Normal operation at Brondong port · Optimal MPPT charging",
    },
  },
  {
    id: "IOT-LOG-2026-00103",
    loggedAt: "2026-03-28 14:10:45",
    serialNo: "SN-CBX120-2603-001",
    itemCode: "FG-CBX-120S",
    customerName: "KUD Sumber Laut Muncar",
    deviceId: "SB-IOT-2603-004",
    chamberTempC: -13.2,
    ambientTempC: 33.4,
    batterySocPct: 33,
    solarWatt: 92,
    compressorStatus: "Running",
    alertLevel: "Warning",
    gpsCoords: "-8.4367,114.3422",
    linkedIssue: null,
    remarks: {
      id: "Cuaca mendung di Muncar · SoC di bawah 35%, pantau pengisian PV",
      en: "Overcast weather in Muncar · SoC below 35%, monitor PV charging",
    },
  },
  {
    id: "IOT-LOG-2026-00102",
    loggedAt: "2026-03-28 13:50:19",
    serialNo: "SN-CRM10-2603-001",
    itemCode: "FG-CRM-10M3",
    customerName: "PT Agro Horti Batu Lestari",
    deviceId: "SB-IOT-2603-003",
    chamberTempC: 2.1,
    ambientTempC: 21.8,
    batterySocPct: 94,
    solarWatt: 1840,
    compressorStatus: "Idle",
    alertLevel: "Normal",
    gpsCoords: "-7.8711,112.5269",
    linkedIssue: null,
    remarks: {
      id: "Mode Chiller Hortikultura (+2°C) stabil · PV 2,7 kWp puncak",
      en: "Horticulture Chiller Mode (+2°C) stable · PV 2.7 kWp peak",
    },
  },
];

const INITIAL_COMMISSIONING: CommissioningDoc[] = [
  {
    id: "FCC-2026-0001",
    project: "PROJ-MNB-2026-001",
    salesOrder: "SAL-ORD-2026-001",
    customerName: "Koperasi Nelayan Mina Bahari Brondong",
    siteLocation: "TPI Brondong, Kab. Lamongan, Jawa Timur",
    serialNo: "SN-CBX250-2603-001",
    engineer: "SB-EMP-015 · Yoga Permana, S.T.",
    date: "2026-03-24",
    solarVocV: 41.8,
    pullDownMin: 95,
    targetTempC: -18.0,
    achievedTempC: -18.4,
    iotVerified: true,
    customerPic: { id: "H. Mukhtar (Ketua Koperasi)", en: "H. Mukhtar (Cooperative Chair)" },
    state: "Accepted",
    items: [
      { id: "c1", category: { id: "Struktur & Insulasi", en: "Structure & Insulation" }, parameter: { id: "Kerapatan gasket pintu & drain plug", en: "Door gasket seal & drain plug" }, standard: { id: "Kedap tanpa kondensasi", en: "Airtight without condensation" }, measured: { id: "Lolos inspeksi", en: "Passed inspection" }, passed: true },
      { id: "c2", category: { id: "Solar PV & MPPT", en: "Solar PV & MPPT" }, parameter: { id: "Tegangan Open-Circuit Panel (Voc)", en: "Panel Open-Circuit Voltage (Voc)" }, standard: { id: ">= 38.0 VDC", en: ">= 38.0 VDC" }, measured: { id: "41.8 VDC", en: "41.8 VDC" }, passed: true },
      { id: "c3", category: { id: "Baterai & BMS", en: "Battery & BMS" }, parameter: { id: "Keseimbangan sel LiFePO4 8S", en: "LiFePO4 8S cell balance" }, standard: { id: "Delta <= 20 mV", en: "Delta <= 20 mV" }, measured: { id: "Delta 8 mV", en: "Delta 8 mV" }, passed: true },
      { id: "c4", category: { id: "Sistem Refrigerasi", en: "Refrigeration System" }, parameter: { id: "Uji pull-down suhu target -18°C", en: "Target -18°C pull-down test" }, standard: { id: "<= 120 menit", en: "<= 120 mins" }, measured: { id: "95 menit (-18.4°C)", en: "95 mins (-18.4°C)" }, passed: true },
      { id: "c5", category: { id: "IoT & Sensor", en: "IoT & Sensors" }, parameter: { id: "Heartbeat 4G Cat-1 & kalibrasi PT100", en: "4G Cat-1 heartbeat & PT100 calibration" }, standard: { id: "Online & deviasi <= 0.3°C", en: "Online & drift <= 0.3°C" }, measured: { id: "Online (+0.1°C)", en: "Online (+0.1°C)" }, passed: true },
    ],
  },
  {
    id: "FCC-2026-0002",
    project: "PROJ-CRM-2026-001",
    salesOrder: "SAL-ORD-2026-002",
    customerName: "PT Agro Horti Batu Lestari",
    siteLocation: "Desa Punten, Kec. Bumiaji, Kota Batu, Jawa Timur",
    serialNo: "SN-CRM10-2603-001",
    engineer: "SB-EMP-015 · Yoga Permana, S.T.",
    date: "2026-03-29",
    solarVocV: 146.5,
    pullDownMin: 118,
    targetTempC: 2.0,
    achievedTempC: 1.8,
    iotVerified: false,
    customerPic: { id: "Budi Hartono (Manajer Kebun)", en: "Budi Hartono (Estate Manager)" },
    state: "Submitted for Sign-off",
    items: [
      { id: "b1", category: { id: "Struktur & Insulasi", en: "Structure & Insulation" }, parameter: { id: "Kunci Cam-Lock panel PU 100mm", en: "100mm PU panel Cam-Lock latches" }, standard: { id: "Seluruh sisi rapat", en: "All sides sealed" }, measured: { id: "Terverifikasi", en: "Verified" }, passed: true },
      { id: "b2", category: { id: "Solar PV & MPPT", en: "Solar PV & MPPT" }, parameter: { id: "Array PV 6× 450Wp (2,7 kWp)", en: "6× 450Wp PV Array (2.7 kWp)" }, standard: { id: "Voc 135–155 VDC", en: "Voc 135–155 VDC" }, measured: { id: "146.5 VDC", en: "146.5 VDC" }, passed: true },
      { id: "b3", category: { id: "Baterai & BMS", en: "Battery & BMS" }, parameter: { id: "Bank 48V 200Ah (4× SA-BATT-24V100)", en: "48V 200Ah Bank (4× SA-BATT-24V100)" }, standard: { id: "SoC >= 80%", en: "SoC >= 80%" }, measured: { id: "SoC 94%", en: "SoC 94%" }, passed: true },
      { id: "b4", category: { id: "Sistem Refrigerasi", en: "Refrigeration System" }, parameter: { id: "Pull-down ruang 10m³ ke +2°C", en: "10m³ room pull-down to +2°C" }, standard: { id: "<= 150 menit", en: "<= 150 mins" }, measured: { id: "118 menit (+1.8°C)", en: "118 mins (+1.8°C)" }, passed: true },
      { id: "b5", category: { id: "IoT & Sensor", en: "IoT & Sensors" }, parameter: { id: "Verifikasi dashboard & alert 4G", en: "Dashboard & 4G alert verification" }, standard: { id: "Online verified", en: "Online verified" }, measured: { id: "Menunggu centang verifikasi", en: "Awaiting verification check" }, passed: false },
    ],
  },
];

const EMPLOYEES: EmployeeRecord[] = [
  { id: "SB-EMP-001", name: "Ir. Baskoro Adi Nugroho, S.T., M.T.", department: { id: "Direksi & QA/QC", en: "Executive & QA/QC" }, costCenter: "CC-01", designation: "President Director", statusPtkp: { id: "Tetap (K/2)", en: "Permanent (K/2)" }, baseIdr: 18000000, allowanceIdr: 4000000, grossIdr: 22000000, bpjsCompanyIdr: 1756246, deductionsIdr: 2660423 },
  { id: "SB-EMP-002", name: "Ratih Kusuma Wardhani, S.T.", department: { id: "Direksi & QA/QC", en: "Executive & QA/QC" }, costCenter: "CC-01", designation: "QA/QC & Compliance Lead", statusPtkp: { id: "Tetap (K/1)", en: "Permanent (K/1)" }, baseIdr: 8500000, allowanceIdr: 1500000, grossIdr: 10000000, bpjsCompanyIdr: 1089000, deductionsIdr: 575000 },
  { id: "SB-EMP-003", name: "Citra Dewi Anggraini, S.Psi.", department: { id: "HR & General Affairs", en: "HR & General Affairs" }, costCenter: "CC-02", designation: "HR & GA Officer", statusPtkp: { id: "Tetap (TK/0)", en: "Permanent (TK/0)" }, baseIdr: 6500000, allowanceIdr: 1000000, grossIdr: 7500000, bpjsCompanyIdr: 816750, deductionsIdr: 400000 },
  { id: "SB-EMP-004", name: "Hendrawan Putra, S.E., BKP", department: { id: "Finance, Accounting & Tax", en: "Finance, Accounting & Tax" }, costCenter: "CC-03", designation: "Finance & Tax Lead", statusPtkp: { id: "Tetap (K/1)", en: "Permanent (K/1)" }, baseIdr: 9000000, allowanceIdr: 1500000, grossIdr: 10500000, bpjsCompanyIdr: 1119346, deductionsIdr: 615423 },
  { id: "SB-EMP-005", name: "Nabila Putri Rahmawati, A.Md.Ak.", department: { id: "Finance, Accounting & Tax", en: "Finance, Accounting & Tax" }, costCenter: "CC-03", designation: "Accounting & AR/AP Staff", statusPtkp: { id: "Tetap (TK/0)", en: "Permanent (TK/0)" }, baseIdr: 5500000, allowanceIdr: 800000, grossIdr: 6300000, bpjsCompanyIdr: 686070, deductionsIdr: 299250 },
  { id: "SB-EMP-006", name: "Teguh Santoso", department: { id: "Purchasing & Vendor Mgmt", en: "Purchasing & Vendor Mgmt" }, costCenter: "CC-04", designation: "Purchasing & Import Specialist", statusPtkp: { id: "Tetap (K/1)", en: "Permanent (K/1)" }, baseIdr: 7500000, allowanceIdr: 1200000, grossIdr: 8700000, bpjsCompanyIdr: 947430, deductionsIdr: 478500 },
  { id: "SB-EMP-007", name: "Bagus Prasetyo", department: { id: "Warehouse & Cold-Chain Logistics", en: "Warehouse & Cold-Chain Logistics" }, costCenter: "CC-05", designation: "Warehouse & Inventory Supervisor", statusPtkp: { id: "Tetap (K/0)", en: "Permanent (K/0)" }, baseIdr: 6200000, allowanceIdr: 1000000, grossIdr: 7200000, bpjsCompanyIdr: 784080, deductionsIdr: 378000 },
  { id: "SB-EMP-008", name: "Fajar Ramadhan", department: { id: "Warehouse & Cold-Chain Logistics", en: "Warehouse & Cold-Chain Logistics" }, costCenter: "CC-05", designation: "Logistics & Material Handler", statusPtkp: { id: "Tetap (TK/0)", en: "Permanent (TK/0)" }, baseIdr: 4800000, allowanceIdr: 700000, grossIdr: 5500000, bpjsCompanyIdr: 598950, deductionsIdr: 233750 },
  { id: "SB-EMP-009", name: "Eko Wahyudi, S.T.", department: { id: "Manufacturing & Assembly", en: "Manufacturing & Assembly" }, costCenter: "CC-06", designation: "Production & Engineering Manager", statusPtkp: { id: "Tetap (K/2)", en: "Permanent (K/2)" }, baseIdr: 10500000, allowanceIdr: 2000000, grossIdr: 12500000, bpjsCompanyIdr: 1253146, deductionsIdr: 790423 },
  { id: "SB-EMP-010", name: "Dimas Setiawan", department: { id: "Manufacturing & Assembly", en: "Manufacturing & Assembly" }, costCenter: "CC-06", designation: "Refrigeration & Piping Technician", statusPtkp: { id: "Tetap (K/0)", en: "Permanent (K/0)" }, baseIdr: 5800000, allowanceIdr: 900000, grossIdr: 6700000, bpjsCompanyIdr: 729630, deductionsIdr: 335000 },
  { id: "SB-EMP-011", name: "Rizal Kurniawan", department: { id: "Manufacturing & Assembly", en: "Manufacturing & Assembly" }, costCenter: "CC-06", designation: "Solar Electrical & BMS Assembler", statusPtkp: { id: "Tetap (TK/0)", en: "Permanent (TK/0)" }, baseIdr: 5800000, allowanceIdr: 900000, grossIdr: 6700000, bpjsCompanyIdr: 729630, deductionsIdr: 335000 },
  { id: "SB-EMP-012", name: "Wahyu Hidayat", department: { id: "Manufacturing & Assembly", en: "Manufacturing & Assembly" }, costCenter: "CC-06", designation: "Sheet Metal & Insulation Fabricator", statusPtkp: { id: "Kontrak (TK/0)", en: "Contract (TK/0)" }, baseIdr: 5200000, allowanceIdr: 800000, grossIdr: 6000000, bpjsCompanyIdr: 653400, deductionsIdr: 270000 },
  { id: "SB-EMP-013", name: "Aditya Pratama, S.Kom.", department: { id: "Sales, B2B/B2G & CRM", en: "Sales, B2B/B2G & CRM" }, costCenter: "CC-07", designation: "B2B & B2G Sales Manager", statusPtkp: { id: "Tetap (K/1)", en: "Permanent (K/1)" }, baseIdr: 9500000, allowanceIdr: 2000000, grossIdr: 11500000, bpjsCompanyIdr: 1188246, deductionsIdr: 745423 },
  { id: "SB-EMP-014", name: "Maya Puspitasari", department: { id: "Sales, B2B/B2G & CRM", en: "Sales, B2B/B2G & CRM" }, costCenter: "CC-07", designation: "Inside Sales & CRM Executive", statusPtkp: { id: "Tetap (TK/0)", en: "Permanent (TK/0)" }, baseIdr: 5500000, allowanceIdr: 1000000, grossIdr: 6500000, bpjsCompanyIdr: 707850, deductionsIdr: 318500 },
  { id: "SB-EMP-015", name: "Yoga Permana, S.T.", department: { id: "Field Installation & IoT Support", en: "Field Installation & IoT Support" }, costCenter: "CC-08", designation: "Field Commissioning & IoT Engineer", statusPtkp: { id: "Tetap (K/0)", en: "Permanent (K/0)" }, baseIdr: 7800000, allowanceIdr: 1500000, grossIdr: 9300000, bpjsCompanyIdr: 1012770, deductionsIdr: 534750 },
  { id: "SB-EMP-016", name: "Arifin Hidayatullah", department: { id: "Field Installation & IoT Support", en: "Field Installation & IoT Support" }, costCenter: "CC-08", designation: "Field Maintenance Technician", statusPtkp: { id: "Kontrak (TK/0)", en: "Contract (TK/0)" }, baseIdr: 5400000, allowanceIdr: 1000000, grossIdr: 6400000, bpjsCompanyIdr: 696960, deductionsIdr: 310400 },
];

const COST_CENTER_PL = [
  { cc: "CC-01", name: { id: "Direksi & QA/QC", en: "Executive & QA/QC" }, revenue: 0, expense: 34845246, note: { id: "Gaji Direksi, QA/QC & Compliance TKDN", en: "Executive Salaries, QA/QC & TKDN Compliance" } },
  { cc: "CC-02", name: { id: "HR & General Affairs", en: "HR & General Affairs" }, revenue: 0, expense: 8316750, note: { id: "Operasional HR, K3 Workshop PIER", en: "HR Operations & PIER Workshop HSE" } },
  { cc: "CC-03", name: { id: "Finance, Accounting & Tax", en: "Finance, Accounting & Tax" }, revenue: 0, expense: 18605416, note: { id: "Pembukuan, AR/AP & Kepatuhan Pajak", en: "Bookkeeping, AR/AP & Tax Compliance" } },
  { cc: "CC-04", name: { id: "Purchasing & Vendor Mgmt", en: "Purchasing & Vendor Mgmt" }, revenue: 0, expense: 9647430, note: { id: "Pengadaan Impor & Lokal", en: "Import & Local Procurement" } },
  { cc: "CC-05", name: { id: "Warehouse & Logistics", en: "Warehouse & Logistics" }, revenue: 0, expense: 14283030, note: { id: "Gudang PIER & Pengiriman Proyek", en: "PIER Warehouse & Project Logistics" } },
  { cc: "CC-06", name: { id: "Manufacturing & Assembly", en: "Manufacturing & Assembly" }, revenue: 0, expense: 35265806, note: { id: "Tenaga Kerja Produksi & Burn-In", en: "Production Labor & Burn-In Testing" } },
  { cc: "CC-07", name: { id: "Sales, B2B/B2G & CRM", en: "Sales, B2B/B2G & CRM" }, revenue: 164800000, expense: 19896096, note: { id: "Penjualan Unit SuryaBox/SuryaRoom", en: "SuryaBox / SuryaRoom Unit Sales" } },
  { cc: "CC-08", name: { id: "Field Installation & IoT", en: "Field Installation & IoT" }, revenue: 12500000, expense: 17209730, note: { id: "Jasa Commissioning & Kontrak AMC IoT", en: "Commissioning Services & IoT AMC Contracts" } },
];

function formatIdr(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatCompactIdr(value: number, lang: "id" | "en" = "id"): string {
  if (Math.abs(value) >= 1_000_000_000) {
    return lang === "id"
      ? `Rp ${(value / 1_000_000_000).toFixed(2)} M`
      : `IDR ${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (Math.abs(value) >= 1_000_000) {
    return lang === "id"
      ? `Rp ${(value / 1_000_000).toFixed(1)} Jt`
      : `IDR ${(value / 1_000_000).toFixed(1)}M`;
  }
  return formatIdr(value);
}

export function SuryaBekuErpDemoPage() {
  const { lang } = useLang();
  const isId = lang === "id";

  const [activeDiv, setActiveDiv] = useState<DivisionId>("cc01");
  const [activeRole, setActiveRole] = useState<RoleId>("Director SBRN");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [awesomeQuery, setAwesomeQuery] = useState("");
  const [awesomeFocused, setAwesomeFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const quickSearchRef = useRef<HTMLInputElement>(null);

  // CC-01 & CC-04 States
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrderDoc[]>(INITIAL_POS);
  const [cellReadings, setCellReadings] = useState<BatteryCellReading[]>(INITIAL_CELL_READINGS);
  const [cellBatchStatus, setCellBatchStatus] = useState<"Pending" | "Pass" | "Hold">("Pass");

  // CC-06 States
  const [selectedBomSku, setSelectedBomSku] = useState<string>(BOMS[0].sku);
  const [bomQtyMultiplier, setBomQtyMultiplier] = useState<number>(1);
  const [workOrders, setWorkOrders] = useState<WorkOrderDoc[]>(INITIAL_WORK_ORDERS);

  // CC-05 States
  const [serials, setSerials] = useState<SerialRecord[]>(INITIAL_SERIALS);
  const [selectedSerialNo, setSelectedSerialNo] = useState<string>(INITIAL_SERIALS[0].serialNo);
  const [serialSearch, setSerialSearch] = useState<string>("");

  // CC-07 States
  const [deals, setDeals] = useState<CrmDeal[]>(INITIAL_DEALS);

  // CC-08 States
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryLog[]>(INITIAL_TELEMETRY);
  const [issues, setIssues] = useState<SupportIssue[]>([]);
  const [commissioningDocs, setCommissioningDocs] =
    useState<CommissioningDoc[]>(INITIAL_COMMISSIONING);
  const [selectedCommissioningId, setSelectedCommissioningId] = useState<string>("FCC-2026-0002");

  // CC-03 States
  const [taxRegime, setTaxRegime] = useState<TaxRegime>("pp55_final");
  const [monthlyGrossIdr, setMonthlyGrossIdr] = useState<number>(177300000);
  const [ppnInputIdr, setPpnInputIdr] = useState<number>(8420000);
  const [ntpnInput, setNtpnInput] = useState<string>("NTPN-SBRN2603-99A1");
  const [taxSubmitted, setTaxSubmitted] = useState<boolean>(false);

  // CC-02 States
  const [deptFilter, setDeptFilter] = useState<string>("ALL");
  const [selectedEmpId, setSelectedEmpId] = useState<string>("SB-EMP-001");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        quickSearchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    applyPageMeta(
      {
        id: {
          title: "Demo Sistem ERP — PT SuryaBeku Rekayasa Nusantara",
          description:
            "Simulasi interaktif Sistem ERP manufaktur (suryabeku_erp): 8 Divisi Solar Cold-Chain, 7 Multi-Level BOM, Telemetri IoT, Commissioning, QC Baterai LiFePO4, dan Pajak UMKM PP 55/2022.",
        },
        en: {
          title: "Enterprise ERP Interactive Demo — PT SuryaBeku Rekayasa Nusantara",
          description:
            "Interactive Enterprise ERP simulation (suryabeku_erp): 8 Solar Cold-Chain Divisions, 7 Multi-Level BOMs, Live IoT Telemetry, Field Commissioning, LiFePO4 QC, and Indonesia UMKM Tax.",
        },
        paths: {
          id: routes.demoDetail("id", "suryabeku-erp"),
          en: routes.demoDetail("en", "suryabeku-erp"),
        },
      },
      lang,
    );
    trackEvent("demo_open", { slug: "suryabeku-erp", location: "demo_page" });
  }, [lang]);

  const whatsappUrl = buildWhatsAppUrl(
    isId
      ? "Halo AppVibe, saya baru mencoba demo Sistem ERP (PT SuryaBeku Rekayasa Nusantara) dan ingin berdiskusi implementasi Custom ERP untuk perusahaan kami."
      : "Hi AppVibe, I just explored the SuryaBeku Enterprise ERP demo (PT SuryaBeku Rekayasa Nusantara) and would like to discuss a Custom ERP implementation for our company.",
  );

  // Derived QA Battery stats
  const batteryStats = useMemo(() => {
    const avgVoltage =
      cellReadings.reduce((sum, c) => sum + c.voltageV, 0) / cellReadings.length;
    const avgIr =
      cellReadings.reduce((sum, c) => sum + c.irMohm, 0) / cellReadings.length;
    const failedCount = cellReadings.filter((c) => c.passFail === "Fail").length;
    return {
      avgVoltage,
      avgIr,
      failedCount,
      grade: failedCount === 0 ? "Grade A (Matched)" : "Grade B (Hold / Re-sort)",
    };
  }, [cellReadings]);

  // Derived Tax Summary
  const taxCalc = useMemo(() => {
    const pphFinal05 = taxRegime === "pp55_final" ? Math.round(monthlyGrossIdr * 0.005) : 0;
    const ppnOutput = taxRegime === "pp55_final" ? 0 : Math.round(monthlyGrossIdr * 0.11);
    const effectiveInput = taxRegime === "pp55_final" ? 0 : ppnInputIdr;
    const netPpn = Math.max(0, ppnOutput - effectiveInput);
    const pph21Ter = 9279842; // Aggregate employee BPJS + PPh21 TER / or tax portion ~4.18M; let's split cleanly
    const pph21Only = 4185000;
    const pph23Jasa = Math.round(12500000 * 0.02); // 2% of SRV-INST-CRM Rp 12.5M = 250.000
    const totalTaxPayable = pphFinal05 + netPpn + pph21Only + pph23Jasa;
    const ytdProjected = 985000000 + monthlyGrossIdr;
    const capPct = Math.min(100, (ytdProjected / 4800000000) * 100);
    return {
      pphFinal05,
      ppnOutput,
      effectiveInput,
      netPpn,
      pph21Ter,
      pph21Only,
      pph23Jasa,
      totalTaxPayable,
      ytdProjected,
      capPct,
    };
  }, [monthlyGrossIdr, ppnInputIdr, taxRegime]);

  // Derived Payroll Totals (Exact from company-profile.md)
  const payrollTotals = useMemo(() => {
    return EMPLOYEES.reduce(
      (acc, emp) => ({
        base: acc.base + emp.baseIdr,
        allowance: acc.allowance + emp.allowanceIdr,
        gross: acc.gross + emp.grossIdr,
        bpjsCo: acc.bpjsCo + emp.bpjsCompanyIdr,
        deductions: acc.deductions + emp.deductionsIdr,
      }),
      { base: 0, allowance: 0, gross: 0, bpjsCo: 0, deductions: 0 },
    );
  }, []);

  const activeDivisionMeta = DIVISIONS.find((d) => d.id === activeDiv) ?? DIVISIONS[0];
  const activeRoleMeta = ROLE_OPTIONS.find((r) => r.role === activeRole) ?? ROLE_OPTIONS[0];
  const activeBom = BOMS.find((b) => b.sku === selectedBomSku) ?? BOMS[0];
  const activeSerial = serials.find((s) => s.serialNo === selectedSerialNo) ?? serials[0];
  const activeCommissioning =
    commissioningDocs.find((c) => c.id === selectedCommissioningId) ?? commissioningDocs[0];
  const selectedEmployee =
    EMPLOYEES.find((e) => e.id === selectedEmpId) ?? EMPLOYEES[0];

  // Quick Search (Ctrl+K) jump items
  const awesomeItems = useMemo(() => {
    const base: { label: string; sub: string; div: DivisionId; onPick?: () => void }[] = [
      ...DIVISIONS.map((d) => ({
        label: `${d.cc} · ${d.workspace[lang]}`,
        sub: d.label[lang],
        div: d.id,
      })),
      ...BOMS.map((b) => ({
        label: `${b.sku} · ${b.bomId}`,
        sub: b.name,
        div: "cc06" as DivisionId,
        onPick: () => setSelectedBomSku(b.sku),
      })),
      ...serials.map((s) => ({
        label: `${s.serialNo} · ${s.iotDeviceId}`,
        sub: s.customerName,
        div: "cc05" as DivisionId,
        onPick: () => setSelectedSerialNo(s.serialNo),
      })),
      {
        label: "Battery Cell QC Batch (QC-BATT-2026-0001)",
        sub: isId ? "Modul Kustom · Grading Sel LiFePO4" : "Custom Module · LiFePO4 Cell Grading",
        div: "cc01",
      },
      {
        label: "Cold Chain Telemetry Log (IoT Breach Simulator)",
        sub: isId ? "Modul Kustom · Stream Telemetri Cold-Chain" : "Custom Module · Live Cold-Chain Stream",
        div: "cc08",
      },
      {
        label: "UMKM Tax Monthly Summary (PP 55/2022 vs PKP)",
        sub: isId ? "Modul Kustom · Kalkulator Pajak & NTPN" : "Custom Module · Tax Calculator & NTPN",
        div: "cc03",
      },
    ];
    const q = awesomeQuery.trim().toLowerCase();
    if (!q) return base.slice(0, 8);
    return base
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [awesomeQuery, lang, serials]);

  // Handlers
  const handleSelectDivision = (divId: DivisionId) => {
    setActiveDiv(divId);
    setMobileMenuOpen(false);
  };

  const handlePoAction = (poId: string, nextState: PoWorkflowState) => {
    setPurchaseOrders((prev) =>
      prev.map((po) => (po.id === poId ? { ...po, workflowState: nextState } : po)),
    );
  };

  const handleToggleCellDefect = () => {
    setCellReadings((prev) => {
      const hasDefect = prev.some((c) => c.passFail === "Fail");
      if (hasDefect) {
        setCellBatchStatus("Pass");
        return INITIAL_CELL_READINGS;
      }
      setCellBatchStatus("Hold");
      return prev.map((c, idx) =>
        idx === 4
          ? { ...c, voltageV: 3.195, irMohm: 0.68, capacityAh: 94.2, passFail: "Fail" }
          : c,
      );
    });
  };

  const handleWorkOrderTransition = (woId: string, nextState: WoGateState) => {
    setWorkOrders((prev) =>
      prev.map((wo) => {
        if (wo.id !== woId) return wo;
        const temp =
          nextState === "QC Pending" && wo.thermalTempC === null
            ? -18.3
            : nextState === "Draft"
              ? null
              : wo.thermalTempC;
        return { ...wo, state: nextState, thermalTempC: temp };
      }),
    );
  };

  const handleAdvanceDeal = (dealId: string) => {
    const order: CrmStage[] = ["Lead", "Opportunity", "Quotation", "Sales Order"];
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = order.indexOf(d.stage);
        const nextStage = order[Math.min(order.length - 1, idx + 1)];
        return { ...d, stage: nextStage };
      }),
    );
  };

  const handleSimulateExcursion = () => {
    const nextNum = 105 + telemetryLogs.length;
    const logId = `IOT-LOG-2026-00${nextNum}`;
    const issueId = `ISS-2026-00${12 + issues.length}`;
    const targetSerial = "SN-CBX250-2603-002";
    const nowTime = "2026-03-28 14:24:11";

    const newLog: TelemetryLog = {
      id: logId,
      loggedAt: nowTime,
      serialNo: targetSerial,
      itemCode: "FG-CBX-250M",
      customerName: "Koperasi Nelayan Mina Bahari Brondong",
      deviceId: "SB-IOT-2603-002",
      chamberTempC: -6.4,
      ambientTempC: 34.2,
      batterySocPct: 18,
      solarWatt: 45,
      compressorStatus: "Fault",
      alertLevel: "Critical",
      gpsCoords: "-6.8897,112.2835",
      linkedIssue: issueId,
      remarks: {
        id: "THRESHOLD BREACH: Suhu ruang >-10°C (-6.4°C) & SoC <20% (18%). Auto-created Issue ticket!",
        en: "THRESHOLD BREACH: Chamber temp >-10°C (-6.4°C) & SoC <20% (18%). Auto-created Issue ticket!",
      },
    };

    const newIssue: SupportIssue = {
      id: issueId,
      createdAt: nowTime,
      serialNo: targetSerial,
      customerName: "Koperasi Nelayan Mina Bahari Brondong",
      subject: `[CRITICAL IoT] Temp Excursion -6.4°C & Compressor Fault (${targetSerial})`,
      priority: "Critical",
      assignedTo: "SB-EMP-016 · Arifin Hidayatullah",
      status: "Open",
      telemetryLogId: logId,
    };

    setTelemetryLogs((prev) => [newLog, ...prev]);
    setIssues((prev) => [newIssue, ...prev]);
    setSerials((prev) =>
      prev.map((s) =>
        s.serialNo === targetSerial
          ? {
              ...s,
              lastTempC: -6.4,
              batterySocPct: 18,
              lastTelemetryAt: "2026-03-28 14:24 WIB",
              commissioningStatus: "Maintenance Required",
            }
          : s,
      ),
    );
  };

  const handleResolveIssue = (issueId: string, serialNo: string) => {
    setIssues((prev) =>
      prev.map((iss) =>
        iss.id === issueId ? { ...iss, status: "Resolved" } : iss,
      ),
    );
    setSerials((prev) =>
      prev.map((s) =>
        s.serialNo === serialNo
          ? {
              ...s,
              lastTempC: -18.1,
              batterySocPct: 84,
              lastTelemetryAt: "2026-03-28 15:05 WIB",
              commissioningStatus: "Commissioned",
            }
          : s,
      ),
    );
  };

  const handleToggleIotVerified = (docId: string) => {
    setCommissioningDocs((prev) =>
      prev.map((doc) => {
        if (doc.id !== docId) return doc;
        const nextVerified = !doc.iotVerified;
        return {
          ...doc,
          iotVerified: nextVerified,
          items: doc.items.map((it) =>
            it.category.id === "IoT & Sensor"
              ? {
                  ...it,
                  passed: nextVerified,
                  measured: nextVerified
                    ? { id: "Online & Terkalibrasi (+0.1°C)", en: "Online & Calibrated (+0.1°C)" }
                    : { id: "Menunggu centang verifikasi", en: "Awaiting verification check" },
                }
              : it,
          ),
        };
      }),
    );
  };

  const handleAcceptCommissioning = (docId: string) => {
    const targetDoc = commissioningDocs.find((d) => d.id === docId);
    if (!targetDoc || !targetDoc.iotVerified) return;

    setCommissioningDocs((prev) =>
      prev.map((doc) =>
        doc.id === docId ? { ...doc, state: "Accepted" } : doc,
      ),
    );
    setSerials((prev) =>
      prev.map((s) =>
        s.serialNo === targetDoc.serialNo
          ? {
              ...s,
              commissioningStatus: "Commissioned",
              commissioningDate: targetDoc.date,
              warrantyExpiry: "2029-03-29",
            }
          : s,
      ),
    );
  };

  // Counts for badges
  const pendingPoCount = purchaseOrders.filter(
    (p) => p.workflowState === "Pending Director Approval",
  ).length;
  const pendingQcWoCount = workOrders.filter((w) => w.state === "QC Pending").length;
  const openIssueCount = issues.filter((i) => i.status !== "Resolved").length;

  const filteredEmployees = useMemo(() => {
    if (deptFilter === "ALL") return EMPLOYEES;
    return EMPLOYEES.filter((e) => e.costCenter === deptFilter);
  }, [deptFilter]);

  const filteredSerials = useMemo(() => {
    const q = serialSearch.trim().toLowerCase();
    if (!q) return serials;
    return serials.filter(
      (s) =>
        s.serialNo.toLowerCase().includes(q) ||
        s.itemCode.toLowerCase().includes(q) ||
        s.customerName.toLowerCase().includes(q) ||
        s.iotDeviceId.toLowerCase().includes(q),
    );
  }, [serialSearch, serials]);

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between p-3.5 pb-20">
      <div>
        {/* Company & App Identity */}
        <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-600 to-sky-700 text-white shadow-xs">
              <Snowflake className="h-4.5 w-4.5" aria-hidden />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                  Enterprise ERP
                </span>
                <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-800">
                  suryabeku_erp
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs font-bold text-slate-900">
                PT SuryaBeku Rekayasa
              </p>
              <p className="truncate text-[10px] text-slate-500">
                {isId ? "PIER Pasuruan · 8 Divisi" : "PIER Pasuruan · 8 Divisions"}
              </p>
            </div>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={isId ? "Tutup sidebar" : "Close sidebar"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>

        {/* 8-Division Workspace Switcher */}
        <div className="mt-4">
          <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {isId ? "Workspace 8 Divisi" : "8-Division Workspaces"}
          </p>
          <nav className="mt-2 space-y-1" aria-label="SuryaBeku Workspaces">
            {DIVISIONS.map((div) => {
              const Icon = div.icon;
              const isActive = activeDiv === div.id;
              let badge: number | null = null;
              let badgeTone = "bg-amber-100 text-amber-800";
              if (div.id === "cc01" && pendingPoCount > 0) badge = pendingPoCount;
              if (div.id === "cc06" && pendingQcWoCount > 0) badge = pendingQcWoCount;
              if (div.id === "cc08" && openIssueCount > 0) {
                badge = openIssueCount;
                badgeTone = "bg-rose-100 text-rose-700";
              }

              return (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => handleSelectDivision(div.id)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors",
                    isActive
                      ? "bg-cyan-50 text-cyan-900 ring-1 ring-cyan-200"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-cyan-700" : "text-slate-400 group-hover:text-slate-600",
                      )}
                      aria-hidden
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{div.label[lang]}</p>
                      <p className="truncate font-mono text-[10px] text-slate-400">
                        {div.cc} · {div.headcount} {isId ? "SDM" : "Staff"}
                      </p>
                    </div>
                  </div>
                  {badge !== null && (
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold",
                        badgeTone,
                      )}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Legal & Architecture Metadata */}
      <div className="mt-5 space-y-2.5">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700">SBRN Compliance</span>
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
              {taxRegime === "pp55_final" ? "PP 55/2022" : "PKP Ready"}
            </span>
          </div>
          <dl className="mt-2 space-y-1 font-mono text-[10px] text-slate-500">
            <div className="flex justify-between">
              <dt>NIB</dt>
              <dd className="text-slate-800">0220104829175</dd>
            </div>
            <div className="flex justify-between">
              <dt>KBLI</dt>
              <dd className="text-slate-800">28193 / 27111</dd>
            </div>
            <div className="flex justify-between">
              <dt>TKDN</dt>
              <dd className="text-cyan-700 font-semibold">38.5% – 52.0%</dd>
            </div>
            <div className="flex justify-between">
              <dt>{isId ? "Modul" : "Modules"}</dt>
              <dd className="text-slate-800">6 Custom · 3 WF</dd>
            </div>
          </dl>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-cyan-700 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-cyan-800"
        >
          <span>{isId ? "Konsultasi Implementasi" : "Discuss Implementation"}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F5F7] text-slate-900 tabular-nums">
      <style>{`
        .sb-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(8, 145, 178, 0.35) transparent;
        }
        .sb-scroll::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .sb-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .sb-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(100, 116, 139, 0.32);
          border-radius: 9999px;
        }
        .sb-scroll::-webkit-scrollbar-thumb:hover {
          background-color: rgba(8, 145, 178, 0.6);
        }
        .sb-scroll-dark {
          scrollbar-width: thin;
          scrollbar-color: rgba(34, 211, 238, 0.35) rgba(15, 23, 42, 0.5);
        }
        .sb-scroll-dark::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .sb-scroll-dark::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 9999px;
        }
        .sb-scroll-dark::-webkit-scrollbar-thumb {
          background-color: rgba(34, 211, 238, 0.35);
          border-radius: 9999px;
        }
        .sb-scroll-dark::-webkit-scrollbar-thumb:hover {
          background-color: rgba(34, 211, 238, 0.65);
        }
        .sb-scroll-hidden {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .sb-scroll-hidden::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {/* Top Enterprise ERP Workspace Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-5">
          {/* Left: Menu toggles + Brand */}
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={isId ? "Buka menu divisi" : "Open division menu"}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={isId ? "Toggle sidebar" : "Toggle sidebar"}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 lg:inline-flex"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" aria-hidden />
              ) : (
                <PanelLeftClose className="h-4 w-4" aria-hidden />
              )}
            </button>

            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-900 text-cyan-400 shadow-xs">
                <Sun className="h-4 w-4 text-amber-400" aria-hidden />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-bold tracking-tight text-slate-900">
                    SuryaBeku ERP
                  </span>
                  <span className="hidden rounded bg-cyan-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 ring-1 ring-cyan-200 sm:inline-block">
                    Workspace
                  </span>
                </div>
                <p className="hidden truncate text-[10px] text-slate-500 sm:block">
                  PT SuryaBeku Rekayasa Nusantara · FY 2026 (IDR)
                </p>
              </div>
            </div>
          </div>

          {/* Center: Quick Search (Ctrl+K) */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                ref={quickSearchRef}
                type="text"
                value={awesomeQuery}
                onFocus={() => setAwesomeFocused(true)}
                onBlur={() => setTimeout(() => setAwesomeFocused(false), 180)}
                onChange={(e) => setAwesomeQuery(e.target.value)}
                placeholder={
                  isId
                    ? "Quick Search: Modul, BOM, Serial No, Divisi..."
                    : "Quick Search: Module, BOM, Serial No, Division..."
                }
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-100/80 pl-8 pr-16 text-xs text-slate-800 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
              />
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400">
                Ctrl+K
              </kbd>
            </div>

            {awesomeFocused && (
              <div className="sb-scroll absolute left-0 right-0 top-11 z-50 max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                <p className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {isId ? "Lompat Cepat Modul & Dokumen" : "Quick Jump: Modules & Records"}
                </p>
                {awesomeItems.length === 0 ? (
                  <p className="px-3 py-2 text-xs text-slate-500">
                    {isId ? "Tidak ada kecocokan." : "No matching records."}
                  </p>
                ) : (
                  awesomeItems.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onMouseDown={() => {
                        setActiveDiv(item.div);
                        item.onPick?.();
                        setAwesomeQuery("");
                        setAwesomeFocused(false);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-cyan-50"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-800">{item.label}</p>
                        <p className="truncate text-[11px] text-slate-500">{item.sub}</p>
                      </div>
                      <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                        {item.div.toUpperCase()}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right: Mobile Search Trigger + Role Switcher + WhatsApp */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label={isId ? "Cari cepat modul" : "Quick search modules"}
              className={cn(
                "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors md:hidden",
                mobileSearchOpen
                  ? "border-cyan-500 bg-cyan-50 text-cyan-700"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100",
              )}
            >
              <Search className="h-3.5 w-3.5" aria-hidden />
            </button>
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-cyan-700" aria-hidden />
              <select
                aria-label={isId ? "Simulasi Role Pengguna" : "Simulate User Role"}
                value={activeRole}
                onChange={(e) => setActiveRole(e.target.value as RoleId)}
                className="max-w-[116px] truncate bg-transparent text-[11px] font-semibold text-slate-800 focus:outline-none sm:max-w-[185px]"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.role} value={opt.role}>
                    {opt.role} ({opt.empId})
                  </option>
                ))}
              </select>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[34px] items-center rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 sm:inline-flex"
            >
              {isId ? "Konsultasi" : "Consult"}
            </a>
          </div>
        </div>

        {/* Mobile Quick Search Bar */}
        {mobileSearchOpen && (
          <div className="border-t border-slate-100 bg-white px-3 py-2.5 md:hidden">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                type="text"
                autoFocus
                value={awesomeQuery}
                onChange={(e) => setAwesomeQuery(e.target.value)}
                placeholder={
                  isId
                    ? "Cari Modul, BOM, Serial No, Divisi..."
                    : "Search Module, BOM, Serial No, Division..."
                }
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
              {awesomeQuery && (
                <button
                  type="button"
                  onClick={() => setAwesomeQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              )}
            </div>
            <div className="sb-scroll mt-1.5 max-h-56 space-y-0.5 overflow-y-auto">
              {awesomeItems.length === 0 ? (
                <p className="px-2 py-2 text-xs text-slate-500">
                  {isId ? "Tidak ada kecocokan." : "No matching records."}
                </p>
              ) : (
                awesomeItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveDiv(item.div);
                      item.onPick?.();
                      setAwesomeQuery("");
                      setMobileSearchOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-cyan-50"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-800">{item.label}</p>
                      <p className="truncate text-[11px] text-slate-500">{item.sub}</p>
                    </div>
                    <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                      {item.div.toUpperCase()}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </header>

      <div className="lg:flex">
        {/* Desktop Persistent/Collapsible Sidebar */}
        {!sidebarCollapsed && (
          <aside className="hidden lg:block lg:w-72 lg:shrink-0 lg:border-r lg:border-slate-200 lg:bg-white">
            <div className="sb-scroll sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
              {renderSidebarContent(false)}
            </div>
          </aside>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden
            />
            <aside className="sb-scroll relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-white shadow-2xl">
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        {/* Main Workspace Canvas */}
        <main className="min-w-0 flex-1 px-3.5 py-5 pb-28 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-5">
            {/* Workspace Breadcrumb & Active Role Banner */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <span>Workspace</span>
                    <ChevronRight className="h-3 w-3" aria-hidden />
                    <span>SuryaBeku ERP</span>
                    <ChevronRight className="h-3 w-3" aria-hidden />
                    <span className="font-semibold text-cyan-700">
                      {activeDivisionMeta.workspace[lang]}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                      {activeDivisionMeta.label[lang]}
                    </h1>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                      {activeDivisionMeta.cc}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="rounded-lg border border-cyan-200 bg-cyan-50/70 px-3 py-1.5">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-cyan-700">
                      {isId ? "Sesi Pengguna Aktif" : "Active User Session"}
                    </span>
                    <p className="font-semibold text-slate-900">
                      {activeRoleMeta.user}{" "}
                      <span className="font-mono text-[11px] text-cyan-700">
                        [{activeRoleMeta.role}]
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Analytics Reports Quick Shortcuts */}
              <div className="sb-scroll-hidden mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-3">
                <span className="mr-1 inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-cyan-600" aria-hidden />
                  {isId ? "Laporan Analitik:" : "Analytics Reports:"}
                </span>
                {[
                  { name: "Manufacturing BOM Cost & WIP", div: "cc06" as DivisionId },
                  { name: "Cold Chain Telemetry Alerts", div: "cc08" as DivisionId },
                  { name: "Field Commissioning & Warranty SLA", div: "cc05" as DivisionId },
                  { name: "UMKM Monthly Tax & Margin Summary", div: "cc03" as DivisionId },
                ].map((rep) => (
                  <button
                    key={rep.name}
                    type="button"
                    onClick={() => setActiveDiv(rep.div)}
                    className={cn(
                      "shrink-0 rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition-colors",
                      activeDiv === rep.div
                        ? "bg-cyan-700 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-cyan-800",
                    )}
                  >
                    {rep.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Division Quick-Scroll Pills */}
            <div className="sb-scroll-hidden -mx-3.5 flex gap-2 overflow-x-auto px-3.5 pb-1 lg:hidden">
              {DIVISIONS.map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setActiveDiv(div.id)}
                  className={cn(
                    "inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                    activeDiv === div.id
                      ? "bg-cyan-700 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600",
                  )}
                >
                  {div.cc} · {div.label[lang]}
                </button>
              ))}
            </div>

            {/* ============================================================== */}
            {/* DIVISION 1: CC-01 EXECUTIVE & QA/QC                            */}
            {/* ============================================================== */}
            {activeDiv === "cc01" && (
              <div className="space-y-5">
                {/* Executive Number Cards */}
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{isId ? "Omzet Maret 2026" : "Mar 2026 Revenue"}</span>
                      <TrendingUp className="h-4 w-4 text-cyan-600" aria-hidden />
                    </div>
                    <p className="mt-2 font-mono text-xl font-bold text-slate-900">
                      {formatIdr(monthlyGrossIdr)}
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-700">
                      SAL-ORD-2026-001 + 002 · Margin ~35.6%
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{isId ? "Persetujuan PO Direktur" : "Director PO Approvals"}</span>
                      <FileCheck2 className="h-4 w-4 text-amber-600" aria-hidden />
                    </div>
                    <p className="mt-2 font-mono text-xl font-bold text-slate-900">
                      {pendingPoCount} {isId ? "Menunggu" : "Pending"}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Workflow: <span className="font-mono">PO Approval SuryaBeku</span> (
                      {isId ? "≥ Rp 25 Jt" : "≥ IDR 25M"})
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Battery Cell QC Batch</span>
                      <BatteryCharging className="h-4 w-4 text-emerald-600" aria-hidden />
                    </div>
                    <p className="mt-2 font-mono text-xl font-bold text-slate-900">
                      {batteryStats.avgVoltage.toFixed(3)} V · {batteryStats.avgIr.toFixed(2)} mΩ
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Status:{" "}
                      <span
                        className={cn(
                          "font-semibold",
                          cellBatchStatus === "Pass" ? "text-emerald-700" : "text-rose-700",
                        )}
                      >
                        {cellBatchStatus} ({batteryStats.grade})
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{isId ? "Unit Terlacak Serial & IoT" : "Serialized IoT Fleet"}</span>
                      <Cpu className="h-4 w-4 text-cyan-600" aria-hidden />
                    </div>
                    <p className="mt-2 font-mono text-xl font-bold text-slate-900">
                      {serials.length} {isId ? "Unit Aktif" : "Active Units"}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {openIssueCount > 0
                        ? isId
                          ? `${openIssueCount} tiket eksursi suhu terbuka`
                          : `${openIssueCount} open temperature excursion tickets`
                        : isId
                          ? "Seluruh unit beroperasi normal"
                          : "All units operating normally"}
                    </p>
                  </div>
                </div>

                {/* Interactive PO Approval SuryaBeku Workflow */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-700">
                          Workflow · Purchase Order
                        </span>
                        <h2 className="text-base font-bold text-slate-900">
                          PO Approval SuryaBeku
                        </h2>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {isId
                          ? "PO bernilai ≥ Rp 25.000.000 otomatis masuk ke state Pending Director Approval untuk ditinjau SB-EMP-001 (Director SBRN)."
                          : "Purchase Orders ≥ IDR 25,000,000 require Director SBRN (SB-EMP-001) approval before submission."}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPurchaseOrders(INITIAL_POS)}
                      className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                      Reset POs
                    </button>
                  </div>

                  <div className="mt-4 space-y-3">
                    {purchaseOrders.map((po) => (
                      <div
                        key={po.id}
                        className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 md:flex-row md:items-center"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-cyan-800">
                              {po.id}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                                po.workflowState === "Approved" &&
                                  "bg-emerald-100 text-emerald-800",
                                po.workflowState === "Pending Director Approval" &&
                                  "bg-amber-100 text-amber-800",
                                po.workflowState === "Rejected" &&
                                  "bg-rose-100 text-rose-800",
                                po.workflowState === "Draft" && "bg-slate-200 text-slate-700",
                              )}
                            >
                              {po.workflowState}
                            </span>
                            {po.quarantineRequired && (
                              <span className="rounded bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
                                LiFePO4 QC Gate
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold text-slate-900">
                            {po.supplierCode} · {po.supplierName}
                          </p>
                          <p className="text-xs text-slate-600">
                            {po.itemsSummary} · <span className="font-mono">{po.date}</span> ·{" "}
                            {po.currency}
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-2.5 md:items-end">
                          <div className="text-left md:text-right">
                            <p className="font-mono text-base font-bold text-slate-900">
                              {formatIdr(po.amountIdr)}
                            </p>
                            {po.amountIdr >= 25000000 && (
                              <p className="text-[10px] font-medium text-amber-700">
                                {isId ? "Wajib Approval Direktur" : "Director Approval Required"}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {po.workflowState === "Pending Director Approval" && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handlePoAction(po.id, "Approved")}
                                  className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handlePoAction(po.id, "Rejected")}
                                  className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                                >
                                  <XCircle className="h-3.5 w-3.5" aria-hidden />
                                  Reject
                                </button>
                              </>
                            )}
                            {(po.workflowState === "Approved" ||
                              po.workflowState === "Rejected") &&
                              po.amountIdr >= 25000000 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePoAction(po.id, "Pending Director Approval")
                                  }
                                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
                                >
                                  Re-open Review
                                </button>
                              )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Modul Kustom: Battery Cell QC Batch */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-700">
                          {isId ? "Modul Kustom" : "Custom Module"} · Battery Cell QC Batch
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-700">
                          QC-BATT-2026-0001
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                            cellBatchStatus === "Pass"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800",
                          )}
                        >
                          {cellBatchStatus === "Pass" ? "PASS — Released to Main RM" : "HOLD — Quarantined"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        Batch <span className="font-mono font-semibold">LFP-2603-HK80</span> (80
                        pcs <span className="font-mono">RM-BATT-LFP24100</span> ·{" "}
                        <span className="font-mono">SUP-002</span>) ·{" "}
                        {isId ? "Toleransi Grade A:" : "Grade A Tolerance:"}{" "}
                        <span className="font-mono">3.25V–3.35V</span> &amp;{" "}
                        <span className="font-mono">IR &le; 0.45 mΩ</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleToggleCellDefect}
                      className={cn(
                        "inline-flex items-center gap-1.5 self-start rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                        batteryStats.failedCount > 0
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "bg-amber-500 text-slate-950 hover:bg-amber-400",
                      )}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
                      {batteryStats.failedCount > 0
                        ? isId
                          ? "Pulihkan Sel #5 (Grade A)"
                          : "Restore Cell #5 (Grade A)"
                        : isId
                          ? "Simulasi Sel Out-of-Spec"
                          : "Simulate Out-of-Spec Cell"}
                    </button>
                  </div>

                  {/* Summary Strip */}
                  <div className="mt-4 grid gap-3 rounded-lg bg-slate-50 p-3 text-xs sm:grid-cols-4">
                    <div>
                      <span className="text-slate-500">Sample Size</span>
                      <p className="font-mono font-bold text-slate-900">
                        {cellReadings.length} / 80 {isId ? "Sel" : "Cells"}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">Avg Voltage</span>
                      <p className="font-mono font-bold text-slate-900">
                        {batteryStats.avgVoltage.toFixed(3)} V
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">Avg Internal Resistance</span>
                      <p className="font-mono font-bold text-slate-900">
                        {batteryStats.avgIr.toFixed(2)} mΩ
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">Inspector</span>
                      <p className="font-semibold text-slate-900">
                        SB-EMP-002 · Ratih Kusuma
                      </p>
                    </div>
                  </div>

                  <div className="sb-scroll mt-4 overflow-x-auto">
                    <table className="w-full min-w-[540px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                          <th className="py-2 pr-3">Cell Serial / QR</th>
                          <th className="py-2 px-3">Voltage (V)</th>
                          <th className="py-2 px-3">Internal Resistance (mΩ)</th>
                          <th className="py-2 px-3">Capacity (Ah)</th>
                          <th className="py-2 pl-3 text-right">Result</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {cellReadings.map((row) => (
                          <tr
                            key={row.cellSerial}
                            className={cn(row.passFail === "Fail" && "bg-rose-50/70")}
                          >
                            <td className="py-2 pr-3 font-mono font-semibold text-slate-800">
                              {row.cellSerial}
                            </td>
                            <td className="py-2 px-3 font-mono text-slate-700">
                              {row.voltageV.toFixed(3)} V
                            </td>
                            <td
                              className={cn(
                                "py-2 px-3 font-mono",
                                row.irMohm > 0.45 ? "font-bold text-rose-700" : "text-slate-700",
                              )}
                            >
                              {row.irMohm.toFixed(2)} mΩ
                            </td>
                            <td className="py-2 px-3 font-mono text-slate-700">
                              {row.capacityAh.toFixed(1)} Ah
                            </td>
                            <td className="py-2 pl-3 text-right">
                              <span
                                className={cn(
                                  "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold",
                                  row.passFail === "Pass"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-rose-100 text-rose-800",
                                )}
                              >
                                {row.passFail}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 2: CC-06 MANUFACTURING & 7 MULTI-LEVEL BOMS           */}
            {/* ============================================================== */}
            {activeDiv === "cc06" && (
              <div className="space-y-5">
                {/* 7 Multi-Level BOM Explorer */}
                <div className="grid gap-5 lg:grid-cols-12">
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                          7 Multi-Level BOMs
                        </span>
                        <h2 className="text-base font-bold text-slate-900">
                          {isId ? "Katalog BOM & Sub-Assembly" : "BOM & Sub-Assembly Catalog"}
                        </h2>
                      </div>
                      <Layers className="h-4.5 w-4.5 text-cyan-600" aria-hidden />
                    </div>

                    <div className="mt-3 space-y-2">
                      {BOMS.map((bom) => {
                        const isSelected = bom.sku === activeBom.sku;
                        const marginPct =
                          bom.sellingPriceIdr !== null
                            ? ((bom.sellingPriceIdr - bom.totalHppIdr) / bom.sellingPriceIdr) * 100
                            : null;
                        return (
                          <button
                            key={bom.sku}
                            type="button"
                            onClick={() => setSelectedBomSku(bom.sku)}
                            className={cn(
                              "w-full rounded-lg border p-3 text-left transition-all",
                              isSelected
                                ? "border-cyan-500 bg-cyan-50/70 ring-1 ring-cyan-200"
                                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50",
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-xs font-bold text-cyan-800">
                                {bom.sku}
                              </span>
                              <span
                                className={cn(
                                  "rounded px-1.5 py-0.5 text-[10px] font-semibold",
                                  bom.level.includes("Level 2")
                                    ? "bg-slate-900 text-white"
                                    : "bg-amber-100 text-amber-800",
                                )}
                              >
                                {bom.level.includes("Level 2") ? "Finished Good" : "Sub-Assembly"}
                              </span>
                            </div>
                            <p className="mt-1 text-xs font-semibold text-slate-900">{bom.name}</p>
                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <span className="font-mono text-slate-600">
                                {isId ? "HPP" : "COGS"}:{" "}
                                <strong className="text-slate-900">{formatIdr(bom.totalHppIdr)}</strong>
                              </span>
                              {marginPct !== null && (
                                <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                  Margin {marginPct.toFixed(1)}%
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* Selected BOM Breakdown */}
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
                    <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-cyan-700">
                            {activeBom.bomId}
                          </span>
                          {activeBom.tkdnPct !== null && (
                            <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                              TKDN {activeBom.tkdnPct}%
                            </span>
                          )}
                          {activeBom.warrantyDays && (
                            <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                              {isId
                                ? `Garansi ${activeBom.warrantyDays} hari`
                                : `${activeBom.warrantyDays}-Day Warranty`}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-slate-900">{activeBom.name}</h3>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                          Routing: {activeBom.routingCode} · {activeBom.workstation}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
                        {[1, 2, 5].map((mult) => (
                          <button
                            key={mult}
                            type="button"
                            onClick={() => setBomQtyMultiplier(mult)}
                            className={cn(
                              "rounded-md px-2.5 py-1 font-mono text-xs font-semibold",
                              bomQtyMultiplier === mult
                                ? "bg-cyan-700 text-white"
                                : "text-slate-600 hover:bg-slate-200/70",
                            )}
                          >
                            {mult}×
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Cost KPI Strip */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                      <div className="rounded-lg bg-slate-50 p-2.5 sm:p-3">
                        <span className="text-[10px] uppercase text-slate-500">Material &amp; Sub-BOM</span>
                        <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 sm:text-sm">
                          {formatIdr(activeBom.materialCostIdr * bomQtyMultiplier)}
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-2.5 sm:p-3">
                        <span className="text-[10px] uppercase text-slate-500">Routing Ops</span>
                        <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 sm:text-sm">
                          {formatIdr(activeBom.operationsCostIdr * bomQtyMultiplier)}
                        </p>
                      </div>
                      <div className="rounded-lg bg-cyan-50 p-2.5 ring-1 ring-cyan-200 sm:p-3">
                        <span className="text-[10px] uppercase text-cyan-800">
                          {isId ? "Total HPP" : "Total COGS"} ({bomQtyMultiplier}×)
                        </span>
                        <p className="mt-0.5 font-mono text-xs font-bold text-cyan-900 sm:text-sm">
                          {formatIdr(activeBom.totalHppIdr * bomQtyMultiplier)}
                        </p>
                      </div>
                      <div className="rounded-lg bg-emerald-50 p-2.5 ring-1 ring-emerald-200 sm:p-3">
                        <span className="text-[10px] uppercase text-emerald-800">
                          {isId ? "Harga Jual B2B" : "B2B Selling Price"}
                        </span>
                        <p className="mt-0.5 font-mono text-xs font-bold text-emerald-900 sm:text-sm">
                          {activeBom.sellingPriceIdr
                            ? formatIdr(activeBom.sellingPriceIdr * bomQtyMultiplier)
                            : "Internal WIP"}
                        </p>
                      </div>
                    </div>

                    {/* Exploded BOM Items */}
                    <div className="sb-scroll mt-4 overflow-x-auto">
                      <table className="w-full min-w-[500px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500">
                            <th className="py-2 pr-2">Item Code</th>
                            <th className="py-2 px-2">Component / Sub-Assembly</th>
                            <th className="py-2 px-2 text-right">Qty ({bomQtyMultiplier}×)</th>
                            <th className="py-2 pl-2 text-right">Cost (IDR)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeBom.lines.map((line) => (
                            <tr key={line.code} className={cn(line.isSubAssembly && "bg-cyan-50/40")}>
                              <td className="py-2 pr-2 font-mono font-semibold text-cyan-800">
                                {line.code}
                                {line.isSubAssembly && (
                                  <span className="ml-1.5 rounded bg-amber-100 px-1 py-0.5 text-[9px] text-amber-800">
                                    Sub-BOM
                                  </span>
                                )}
                              </td>
                              <td className="py-2 px-2 text-slate-800">{line.name[lang]}</td>
                              <td className="py-2 px-2 text-right font-mono text-slate-700">
                                {line.qty * bomQtyMultiplier} {line.uom}
                              </td>
                              <td className="py-2 pl-2 text-right font-mono font-semibold text-slate-900">
                                {formatIdr(line.unitCostIdr * line.qty * bomQtyMultiplier)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>

                {/* Interactive Work Order QC Gate */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="rounded bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-700">
                        Workflow · Work Order QC Gate
                      </span>
                      <h2 className="mt-1 text-base font-bold text-slate-900">
                        Work Order QC Gate (Draft &rarr; Released &rarr; QC Pending &rarr; QC Passed &rarr; Completed)
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWorkOrders(INITIAL_WORK_ORDERS)}
                      className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                      Reset WOs
                    </button>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {workOrders.map((wo) => {
                      const steps: WoGateState[] = [
                        "Draft",
                        "Released",
                        "QC Pending",
                        "QC Passed",
                        "Completed",
                      ];
                      const activeStepIdx = steps.indexOf(wo.state);
                      return (
                        <div
                          key={wo.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-cyan-800">
                                  {wo.id}
                                </span>
                                <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                                  {wo.qty}× {wo.itemCode}
                                </span>
                              </div>
                              <p className="mt-1 text-sm font-bold text-slate-900">
                                {wo.itemName[lang]}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                Ref: <span className="font-mono">{wo.salesOrderRef[lang]}</span> ·{" "}
                                {wo.workstation}
                              </p>
                            </div>
                            <span
                              className={cn(
                                "shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                                wo.state === "Completed" && "bg-emerald-100 text-emerald-800",
                                wo.state === "QC Passed" && "bg-cyan-100 text-cyan-800",
                                wo.state === "QC Pending" && "bg-amber-100 text-amber-800",
                                wo.state === "Released" && "bg-sky-100 text-sky-800",
                                wo.state === "Draft" && "bg-slate-200 text-slate-700",
                              )}
                            >
                              {wo.state}
                            </span>
                          </div>

                          {/* Stepper Bar */}
                          <div className="mt-3 flex items-center gap-1">
                            {steps.map((st, idx) => (
                              <div
                                key={st}
                                title={st}
                                className={cn(
                                  "h-1.5 flex-1 rounded-full",
                                  idx <= activeStepIdx ? "bg-cyan-600" : "bg-slate-200",
                                )}
                              />
                            ))}
                          </div>
                          <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500">
                            <span>
                              {wo.thermalTempC !== null
                                ? `Burn-In Temp: ${wo.thermalTempC}°C`
                                : isId
                                  ? "Belum uji burn-in"
                                  : "Burn-in test pending"}
                            </span>
                            <span className="font-mono font-semibold text-slate-800">
                              {formatIdr(wo.totalCostIdr)}
                            </span>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {wo.state === "Draft" && (
                              <button
                                type="button"
                                onClick={() => handleWorkOrderTransition(wo.id, "Released")}
                                className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                              >
                                Release to Shop Floor
                              </button>
                            )}
                            {wo.state === "Released" && (
                              <button
                                type="button"
                                onClick={() => handleWorkOrderTransition(wo.id, "QC Pending")}
                                className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                              >
                                Submit for Burn-In QC
                              </button>
                            )}
                            {wo.state === "QC Pending" && (
                              <button
                                type="button"
                                onClick={() => handleWorkOrderTransition(wo.id, "QC Passed")}
                                className="rounded-md bg-cyan-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-800"
                              >
                                Pass QC Gate (-18°C Verified)
                              </button>
                            )}
                            {wo.state === "QC Passed" && (
                              <button
                                type="button"
                                onClick={() => handleWorkOrderTransition(wo.id, "Completed")}
                                className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                              >
                                Complete Manufacture &amp; Mint Serial
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 5 Workstations Table */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold text-slate-900">
                    {isId
                      ? "5 Workstations & Kapasitas Workshop PIER / Lab Sidoarjo"
                      : "5 Workstations & PIER Workshop / Sidoarjo Lab Capacity"}
                  </h3>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                    {WORKSTATIONS.map((ws) => (
                      <div key={ws.code} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                        <p className="font-mono text-[11px] font-bold text-cyan-800">{ws.code}</p>
                        <p className="mt-1 font-semibold text-slate-900">{ws.name[lang]}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{ws.location}</p>
                        <p className="mt-2 font-mono text-[11px] text-slate-800">
                          {formatIdr(ws.rateIdr)}/{isId ? "jam" : "hr"} · {ws.capPerDay}{" "}
                          {isId ? "unit/hr" : "units/day"}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 3: CC-05 WAREHOUSE & SERIALIZED STOCK                 */}
            {/* ============================================================== */}
            {activeDiv === "cc05" && (
              <div className="space-y-5">
                {/* 6 Warehouses Grid */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                        6 Warehouses · Stock Ledger IDR
                      </span>
                      <h2 className="text-base font-bold text-slate-900">
                        {isId ? "Struktur 6 Gudang Operasional SBRN" : "6 Operational Warehouses (SBRN)"}
                      </h2>
                    </div>
                    <Boxes className="h-5 w-5 text-cyan-600" aria-hidden />
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {WAREHOUSES.map((wh) => (
                      <div
                        key={wh.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-cyan-100 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-900">
                            {wh.type}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            {wh.totalSkus} SKU
                          </span>
                        </div>
                        <h3 className="mt-2 text-sm font-bold text-slate-900">
                          {wh.shortName[lang]}
                        </h3>
                        <p className="font-mono text-[10px] text-slate-400">{wh.erpName[lang]}</p>
                        <p className="mt-2 font-mono text-base font-bold text-slate-900">
                          {formatIdr(wh.valuationIdr)}
                        </p>
                        <p className="mt-1.5 text-[11px] text-slate-600">{wh.highlight[lang]}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Interactive Serial No Lookup + Commissioning & Warranty Sync */}
                <div className="grid gap-5 lg:grid-cols-12">
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6">
                    <div className="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                          Serial No Registry
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">
                          {isId ? "Pencarian Serial No & Garansi" : "Serial No & Warranty Lookup"}
                        </h3>
                      </div>
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                          aria-hidden
                        />
                        <input
                          type="text"
                          value={serialSearch}
                          onChange={(e) => setSerialSearch(e.target.value)}
                          placeholder="SN-CBX250 / CUST / IOT..."
                          className="h-8 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-2.5 text-xs focus:border-cyan-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-3 space-y-2">
                      {filteredSerials.map((s) => (
                        <button
                          key={s.serialNo}
                          type="button"
                          onClick={() => setSelectedSerialNo(s.serialNo)}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 rounded-lg border p-3 text-left transition-colors",
                            s.serialNo === activeSerial.serialNo
                              ? "border-cyan-500 bg-cyan-50/70"
                              : "border-slate-200 hover:bg-slate-50",
                          )}
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-bold text-cyan-800">
                              {s.serialNo}
                            </p>
                            <p className="truncate text-xs font-medium text-slate-800">
                              {s.customerName}
                            </p>
                            <p className="font-mono text-[10px] text-slate-500">
                              {s.itemCode} · IoT: {s.iotDeviceId}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                              s.commissioningStatus === "Commissioned" &&
                                "bg-emerald-100 text-emerald-800",
                              s.commissioningStatus === "In Transit" &&
                                "bg-amber-100 text-amber-800",
                              s.commissioningStatus === "Maintenance Required" &&
                                "bg-rose-100 text-rose-800",
                            )}
                          >
                            {s.commissioningStatus}
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Selected Serial Detail Card */}
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6">
                    <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                          Serial No · Custom Fields Sync
                        </span>
                        <h3 className="mt-0.5 font-mono text-base font-bold text-slate-900">
                          {activeSerial.serialNo}
                        </h3>
                        <p className="text-xs text-slate-600">{activeSerial.itemName}</p>
                      </div>
                      <QrCode className="h-6 w-6 text-slate-400" aria-hidden />
                    </div>

                    <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-lg bg-slate-50 p-3">
                        <dt className="text-[10px] uppercase text-slate-500">
                          {isId ? "Pelanggan" : "Customer"}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-900">
                          {activeSerial.customerName}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3">
                        <dt className="text-[10px] uppercase text-slate-500">IoT Device / IMEI</dt>
                        <dd className="mt-0.5 font-mono font-semibold text-cyan-800">
                          {activeSerial.iotDeviceId}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3">
                        <dt className="text-[10px] uppercase text-slate-500">
                          custom_commissioning_status
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-900">
                          {activeSerial.commissioningStatus}{" "}
                          {activeSerial.commissioningDate && (
                            <span className="font-mono text-[11px] text-slate-500">
                              ({activeSerial.commissioningDate})
                            </span>
                          )}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3">
                        <dt className="text-[10px] uppercase text-slate-500">
                          Warranty Expiry ({activeSerial.warrantyDays}d)
                        </dt>
                        <dd className="mt-0.5 font-mono font-semibold text-emerald-700">
                          {activeSerial.warrantyExpiry ??
                            (isId ? "Aktif saat Commissioning" : "Active upon Commissioning")}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-slate-900 p-3 text-white col-span-2 flex items-center justify-between">
                        <div>
                          <dt className="text-[10px] uppercase text-slate-400">
                            {isId
                              ? "Live Sync dari Cold Chain Telemetry Log"
                              : "Live Sync from Cold Chain Telemetry Log"}
                          </dt>
                          <dd className="mt-0.5 font-mono text-sm font-bold text-cyan-300">
                            {isId ? "Suhu" : "Temp"}: {activeSerial.lastTempC}°C · SoC:{" "}
                            {activeSerial.batterySocPct}%
                          </dd>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">
                          {activeSerial.lastTelemetryAt}
                        </span>
                      </div>
                    </dl>
                  </section>
                </div>

                {/* Raw Material Reorder Watchlist */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold text-slate-900">
                    {isId
                      ? "Reorder Level Watchlist (Bahan Baku Utama & Batch)"
                      : "Reorder Level Watchlist (Main Raw Materials & Batches)"}
                  </h3>
                  <div className="sb-scroll mt-3 overflow-x-auto">
                    <table className="w-full min-w-[540px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                          <th className="py-2 pr-3">Item Code</th>
                          <th className="py-2 px-3">Material</th>
                          <th className="py-2 px-3">Batch No</th>
                          <th className="py-2 px-3 text-right">Stock</th>
                          <th className="py-2 px-3 text-right">Min Qty</th>
                          <th className="py-2 pl-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {STOCK_WATCHLIST.map((item) => (
                          <tr key={item.code}>
                            <td className="py-2 pr-3 font-mono font-semibold text-cyan-800">
                              {item.code}
                            </td>
                            <td className="py-2 px-3 text-slate-800">{item.name[lang]}</td>
                            <td className="py-2 px-3 font-mono text-slate-500">{item.batch}</td>
                            <td className="py-2 px-3 text-right font-mono font-bold text-slate-900">
                              {item.qty} {item.uom}
                            </td>
                            <td className="py-2 px-3 text-right font-mono text-slate-500">
                              {item.minQty} {item.uom}
                            </td>
                            <td className="py-2 pl-3 text-right">
                              <span
                                className={cn(
                                  "rounded-full px-2 py-0.5 text-[10px] font-bold",
                                  item.status === "Aman"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-amber-100 text-amber-800",
                                )}
                              >
                                {item.status === "Reorder" ? "Reorder MR" : isId ? "Aman" : "Safe"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 4: CC-04 PURCHASING & IMPORT                          */}
            {/* ============================================================== */}
            {activeDiv === "cc04" && (
              <div className="space-y-5">
                {/* Quarantine Gate Flow Banner */}
                <section className="rounded-xl border border-cyan-200 bg-gradient-to-r from-cyan-50 via-white to-amber-50 p-5 shadow-xs">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                    LiFePO4 Incoming Quarantine Gate
                  </span>
                  <h2 className="mt-1 text-base font-bold text-slate-900">
                    {isId
                      ? "Alur Pengadaan Impor & Karantina QC Sel Baterai"
                      : "Import Procurement & Battery Cell QC Quarantine Flow"}
                  </h2>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-4">
                    {[
                      {
                        step: "1. Purchase Order",
                        desc: isId
                          ? "SUP-002 (USD->IDR) ≥ Rp 25 Jt -> Approval Direktur"
                          : "SUP-002 (USD->IDR) ≥ IDR 25M -> Director Approval",
                      },
                      {
                        step: "2. Landed Cost",
                        desc: isId
                          ? "Bea Masuk + Freight Tanjung Perak -> PIER"
                          : "Import Duty + Freight Tanjung Perak -> PIER",
                      },
                      {
                        step: isId ? "3. Karantina QC" : "3. QC Quarantine",
                        desc: isId
                          ? "Purchase Receipt masuk ke Gudang Karantina QC"
                          : "Purchase Receipt routed to QC Quarantine Warehouse",
                      },
                      {
                        step: "4. Battery QC Pass",
                        desc: isId
                          ? `Status saat ini: ${cellBatchStatus} -> Bahan Baku Utama`
                          : `Current status: ${cellBatchStatus} -> Main Raw Materials`,
                      },
                    ].map((node) => (
                      <div key={node.step} className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
                        <p className="font-bold text-cyan-800">{node.step}</p>
                        <p className="mt-1 text-[11px] text-slate-600">{node.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 7 Suppliers Table */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                        Supplier Master (SUP-001..007)
                      </span>
                      <h3 className="text-base font-bold text-slate-900">
                        {isId ? "7 Pemasok Impor & Lokal" : "7 Import & Local Suppliers"}
                      </h3>
                    </div>
                    <Globe className="h-5 w-5 text-cyan-600" aria-hidden />
                  </div>

                  <div className="sb-scroll mt-3 overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                          <th className="py-2 pr-3">{isId ? "Kode" : "Code"}</th>
                          <th className="py-2 px-3">{isId ? "Pemasok" : "Supplier"}</th>
                          <th className="py-2 px-3">{isId ? "Grup & Asal" : "Group & Origin"}</th>
                          <th className="py-2 px-3">
                            {isId ? "Komponen Utama" : "Key Components"}
                          </th>
                          <th className="py-2 px-3">{isId ? "Termin" : "Terms"}</th>
                          <th className="py-2 pl-3 text-right">Lead Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {SUPPLIERS.map((sup) => (
                          <tr key={sup.code} className="hover:bg-slate-50/70">
                            <td className="py-2.5 pr-3 font-mono font-bold text-cyan-800">
                              {sup.code}
                            </td>
                            <td className="py-2.5 px-3 font-semibold text-slate-900">
                              {sup.name}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600">
                              <span
                                className={cn(
                                  "mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold",
                                  sup.group.id.includes("Impor")
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-slate-100 text-slate-700",
                                )}
                              >
                                {sup.group[lang]}
                              </span>
                              {sup.origin[lang]}
                            </td>
                            <td className="py-2.5 px-3 text-slate-700">{sup.items[lang]}</td>
                            <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600">
                              {sup.terms[lang]}
                            </td>
                            <td className="py-2.5 pl-3 text-right font-mono font-semibold text-slate-900">
                              {sup.leadDays} {isId ? "hr" : "d"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Active Purchase Orders synced with CC-01 */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold text-slate-900">
                    {isId
                      ? "Purchase Orders & Landed Cost Impor"
                      : "Purchase Orders & Import Landed Cost"}
                  </h3>
                  <div className="mt-3 grid gap-3 md:grid-cols-3">
                    {purchaseOrders.map((po) => (
                      <div key={po.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-cyan-800">{po.id}</span>
                          <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200">
                            {po.workflowState}
                          </span>
                        </div>
                        <p className="mt-1.5 font-semibold text-slate-900">{po.supplierName}</p>
                        <p className="mt-1 text-[11px] text-slate-600">{po.itemsSummary}</p>
                        <p className="mt-2 font-mono text-sm font-bold text-slate-900">
                          {formatIdr(po.amountIdr)}
                        </p>
                        {po.landedCostIdr && (
                          <p className="mt-0.5 font-mono text-[10px] text-amber-700">
                            + Landed Cost Voucher: {formatIdr(po.landedCostIdr)}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 5: CC-07 SALES & B2B/B2G CRM                          */}
            {/* ============================================================== */}
            {activeDiv === "cc07" && (
              <div className="space-y-5">
                {/* Interactive CRM Pipeline */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                        CRM Pipeline · Lead &rarr; Opportunity &rarr; Quotation &rarr; Sales Order
                      </span>
                      <h2 className="mt-1 text-base font-bold text-slate-900">
                        {isId
                          ? "Pipeline Penjualan B2B Koperasi, Agribisnis & Tender B2G"
                          : "B2B Cooperative, Agribusiness & B2G Tender Sales Pipeline"}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDeals(INITIAL_DEALS)}
                      className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                      Reset Pipeline
                    </button>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {deals.map((deal) => {
                      const grossMargin = deal.revenueIdr - deal.hppIdr;
                      const marginPct = (grossMargin / deal.revenueIdr) * 100;
                      return (
                        <div
                          key={deal.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-cyan-800">
                              {deal.id}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                                deal.stage === "Sales Order" && "bg-emerald-100 text-emerald-800",
                                deal.stage === "Quotation" && "bg-amber-100 text-amber-800",
                                deal.stage === "Opportunity" && "bg-sky-100 text-sky-800",
                                deal.stage === "Lead" && "bg-slate-200 text-slate-700",
                              )}
                            >
                              {deal.stage}
                            </span>
                          </div>
                          <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                            {deal.customerCode} · {deal.customerName}
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            {deal.channel[lang]} · {deal.contractRef}
                          </p>
                          <p className="mt-2 rounded bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-700 ring-1 ring-slate-200">
                            {deal.items}
                          </p>

                          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                            <div>
                              <span className="text-[10px] text-slate-500">
                                {isId ? "Nilai Order" : "Order Value"}
                              </span>
                              <p className="font-mono font-bold text-slate-900">
                                {formatCompactIdr(deal.revenueIdr, lang)}
                              </p>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-500">
                                {isId ? "Est. HPP" : "Est. COGS"}
                              </span>
                              <p className="font-mono font-semibold text-slate-700">
                                {formatCompactIdr(deal.hppIdr, lang)}
                              </p>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-500">Gross Margin</span>
                              <p className="font-mono font-bold text-emerald-700">
                                {marginPct.toFixed(1)}%
                              </p>
                            </div>
                          </div>

                          {deal.stage !== "Sales Order" && (
                            <button
                              type="button"
                              onClick={() => handleAdvanceDeal(deal.id)}
                              className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-cyan-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-800"
                            >
                              <span>
                                {deal.stage === "Quotation"
                                  ? isId
                                    ? "Konversi ke Sales Order"
                                    : "Convert to Sales Order"
                                  : isId
                                    ? "Majukan Tahap Pipeline"
                                    : "Advance Pipeline Stage"}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 7 Customers Master */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                    Customer Master (CUST-001..007)
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900">
                    {isId
                      ? "7 Mitra Koperasi Nelayan, Agribisnis, B2G & Logistik"
                      : "7 Fishermen Coop, Agribusiness, B2G & Logistics Partners"}
                  </h3>
                  <div className="sb-scroll mt-3 overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                          <th className="py-2 pr-3">{isId ? "Kode" : "Code"}</th>
                          <th className="py-2 px-3">{isId ? "Pelanggan" : "Customer"}</th>
                          <th className="py-2 px-3">
                            {isId ? "Segmen & Wilayah" : "Segment & Region"}
                          </th>
                          <th className="py-2 px-3">
                            {isId ? "Produk/Jasa Utama" : "Key Products & Services"}
                          </th>
                          <th className="py-2 px-3">{isId ? "Termin" : "Terms"}</th>
                          <th className="py-2 pl-3 text-right">
                            {isId ? "Limit Kredit" : "Credit Limit"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {CUSTOMERS.map((c) => (
                          <tr key={c.code} className="hover:bg-slate-50/70">
                            <td className="py-2.5 pr-3 font-mono font-bold text-cyan-800">
                              {c.code}
                            </td>
                            <td className="py-2.5 px-3 font-semibold text-slate-900">{c.name}</td>
                            <td className="py-2.5 px-3 text-slate-600">
                              <span className="mr-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                                {c.group[lang]}
                              </span>
                              {c.city[lang]}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[11px] text-slate-700">
                              {c.products}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600">{c.terms[lang]}</td>
                            <td className="py-2.5 pl-3 text-right font-mono font-semibold text-slate-900">
                              {formatIdr(c.creditLimitIdr)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 6: CC-08 FIELD COMMISSIONING & IOT TELEMETRY          */}
            {/* ============================================================== */}
            {activeDiv === "cc08" && (
              <div className="space-y-5">
                {/* Live Simulated Cold Chain Telemetry Log */}
                <section className="rounded-xl border border-slate-800 bg-slate-950 p-5 text-slate-100 shadow-sm">
                  <div className="flex flex-col gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-400" />
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                          {isId ? "Modul Kustom" : "Custom Module"} · Cold Chain Telemetry Log
                        </span>
                      </div>
                      <h2 className="mt-1 text-base font-bold text-white">
                        {isId
                          ? "Stream Telemetri IoT ESP32-S3 (LoRa / 4G Cat-1)"
                          : "Live IoT ESP32-S3 Telemetry Stream (LoRa / 4G Cat-1)"}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Rule <span className="font-mono text-cyan-300">validate()</span>:
                        Chamber &gt; -10°C / SoC &lt; 20% / Fault &rarr; Critical + auto-create{" "}
                        <span className="font-mono text-amber-300">Issue</span> ticket.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleSimulateExcursion}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-rose-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-rose-500 sm:w-auto sm:self-start sm:py-2"
                    >
                      <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden />
                      <span>Simulate Temp Excursion / Threshold Breach</span>
                    </button>
                  </div>

                  <div className="sb-scroll-dark mt-4 max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
                    {telemetryLogs.map((log) => (
                      <div
                        key={log.id}
                        className={cn(
                          "rounded-lg border p-3.5 text-xs",
                          log.alertLevel === "Critical"
                            ? "border-rose-500/60 bg-rose-950/40"
                            : log.alertLevel === "Warning"
                              ? "border-amber-500/50 bg-amber-950/30"
                              : "border-slate-800 bg-slate-900/90",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono font-bold text-cyan-300">{log.id}</span>
                            <span className="font-mono text-[11px] text-slate-400">
                              {log.serialNo} ({log.deviceId})
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold",
                                log.alertLevel === "Critical" && "bg-rose-500 text-white",
                                log.alertLevel === "Warning" && "bg-amber-400 text-slate-950",
                                log.alertLevel === "Normal" && "bg-emerald-500/20 text-emerald-300",
                              )}
                            >
                              {log.alertLevel}
                            </span>
                            {log.linkedIssue && (
                              <span className="rounded bg-rose-900 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-200 ring-1 ring-rose-500/50">
                                Linked Issue: {log.linkedIssue}
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[11px] text-slate-400">
                            {log.loggedAt}
                          </span>
                        </div>

                        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                          <div className="rounded bg-slate-950/80 px-2.5 py-1.5">
                            <span className="text-[10px] text-slate-400">Box Temp</span>
                            <p
                              className={cn(
                                "font-mono text-sm font-bold",
                                log.chamberTempC > -10 && log.itemCode !== "FG-CRM-10M3"
                                  ? "text-rose-400"
                                  : "text-cyan-300",
                              )}
                            >
                              {log.chamberTempC}°C
                            </p>
                          </div>
                          <div className="rounded bg-slate-950/80 px-2.5 py-1.5">
                            <span className="text-[10px] text-slate-400">Battery SoC</span>
                            <p
                              className={cn(
                                "font-mono text-sm font-bold",
                                log.batterySocPct < 20 ? "text-rose-400" : "text-emerald-300",
                              )}
                            >
                              {log.batterySocPct}%
                            </p>
                          </div>
                          <div className="rounded bg-slate-950/80 px-2.5 py-1.5">
                            <span className="text-[10px] text-slate-400">Solar PV</span>
                            <p className="font-mono text-sm font-bold text-amber-300">
                              {log.solarWatt} W
                            </p>
                          </div>
                          <div className="rounded bg-slate-950/80 px-2.5 py-1.5">
                            <span className="text-[10px] text-slate-400">Compressor</span>
                            <p className="font-mono text-sm font-semibold text-slate-200">
                              {log.compressorStatus}
                            </p>
                          </div>
                          <div className="col-span-2 rounded bg-slate-950/80 px-2.5 py-1.5 sm:col-span-1">
                            <span className="text-[10px] text-slate-400">
                              {isId ? "Pelanggan" : "Customer"}
                            </span>
                            <p className="truncate font-medium text-slate-200">
                              {log.customerName}
                            </p>
                          </div>
                        </div>

                        <p className="mt-2 text-[11px] text-slate-300">{log.remarks[lang]}</p>
                      </div>
                    ))}
                  </div>

                  {/* Auto-created Issue Tickets */}
                  {issues.length > 0 && (
                    <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/30 p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
                        Auto-Generated Support Issues ({issues.length})
                      </h3>
                      <div className="mt-2.5 space-y-2">
                        {issues.map((iss) => (
                          <div
                            key={iss.id}
                            className="flex flex-col justify-between gap-2 rounded-md bg-slate-900 p-3 text-xs sm:flex-row sm:items-center"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-rose-300">{iss.id}</span>
                                <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-bold text-rose-200">
                                  {iss.status}
                                </span>
                              </div>
                              <p className="mt-1 font-semibold text-white">{iss.subject}</p>
                              <p className="text-[11px] text-slate-400">
                                Assigned: {iss.assignedTo} · Trigger: {iss.telemetryLogId}
                              </p>
                            </div>
                            {iss.status !== "Resolved" && (
                              <button
                                type="button"
                                onClick={() => handleResolveIssue(iss.id, iss.serialNo)}
                                className="shrink-0 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                              >
                                Log Maintenance Visit &amp; Resolve
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                {/* Interactive Field Commissioning Checklist */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="rounded bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-700">
                        {isId ? "Modul Kustom & Alur Kerja" : "Custom Module & Workflow"} · Field Commissioning Checklist
                      </span>
                      <h2 className="mt-1 text-base font-bold text-slate-900">
                        {isId
                          ? "Berita Acara & Sign-off Commissioning Lapangan"
                          : "Field Commissioning Report & Sign-off"}
                      </h2>
                    </div>
                    <div className="flex gap-2">
                      {commissioningDocs.map((doc) => (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setSelectedCommissioningId(doc.id)}
                          className={cn(
                            "rounded-lg px-3 py-1.5 font-mono text-xs font-semibold",
                            doc.id === activeCommissioning.id
                              ? "bg-cyan-700 text-white"
                              : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100",
                          )}
                        >
                          {doc.id}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 rounded-lg bg-slate-50 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <span className="text-slate-500">
                        {isId ? "Pelanggan & Lokasi" : "Customer & Site Location"}
                      </span>
                      <p className="font-semibold text-slate-900">
                        {activeCommissioning.customerName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {activeCommissioning.siteLocation}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">Serial No &amp; Project</span>
                      <p className="font-mono font-bold text-cyan-800">
                        {activeCommissioning.serialNo}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        {activeCommissioning.project} · {activeCommissioning.salesOrder}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">
                        {isId ? "Pull-Down & Suhu Tercapai" : "Pull-Down & Achieved Temp"}
                      </span>
                      <p className="font-mono font-bold text-emerald-700">
                        {activeCommissioning.achievedTempC}°C (Target {activeCommissioning.targetTempC}°C)
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {isId ? "Durasi" : "Duration"}: {activeCommissioning.pullDownMin}{" "}
                        {isId ? "menit" : "mins"} · Voc {activeCommissioning.solarVocV}V
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-500">
                        {isId ? "Status Sign-off" : "Sign-off Status"}
                      </span>
                      <p className="mt-0.5">
                        <span
                          className={cn(
                            "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                            activeCommissioning.state === "Accepted"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800",
                          )}
                        >
                          {activeCommissioning.state}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        PIC: {activeCommissioning.customerPic[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="sb-scroll mt-4 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                          <th className="py-2 pr-3">{isId ? "Kategori" : "Category"}</th>
                          <th className="py-2 px-3">{isId ? "Parameter Uji" : "Test Parameter"}</th>
                          <th className="py-2 px-3">{isId ? "Standar" : "Standard"}</th>
                          <th className="py-2 px-3">
                            {isId ? "Nilai Terukur" : "Measured Value"}
                          </th>
                          <th className="py-2 pl-3 text-right">{isId ? "Lulus" : "Pass"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeCommissioning.items.map((item) => (
                          <tr key={item.id}>
                            <td className="py-2 pr-3 font-semibold text-slate-800">
                              {item.category[lang]}
                            </td>
                            <td className="py-2 px-3 text-slate-700">{item.parameter[lang]}</td>
                            <td className="py-2 px-3 font-mono text-slate-500">
                              {item.standard[lang]}
                            </td>
                            <td className="py-2 px-3 font-mono font-semibold text-slate-900">
                              {item.measured[lang]}
                            </td>
                            <td className="py-2 pl-3 text-right">
                              {item.passed ? (
                                <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-600" aria-hidden />
                              ) : (
                                <XCircle className="ml-auto h-4 w-4 text-amber-500" aria-hidden />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {activeCommissioning.state !== "Accepted" && (
                    <div className="mt-4 flex flex-col justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 sm:flex-row sm:items-center">
                      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800">
                        <input
                          type="checkbox"
                          checked={activeCommissioning.iotVerified}
                          onChange={() => handleToggleIotVerified(activeCommissioning.id)}
                          className="h-4 w-4 rounded border-slate-300 text-cyan-700 focus:ring-cyan-500"
                        />
                        <span>
                          iot_online_verified = 1 ({isId ? "Syarat Workflow" : "Workflow Gate"}{" "}
                          <span className="font-mono">Field Commissioning Sign-off</span>)
                        </span>
                      </label>
                      <button
                        type="button"
                        disabled={!activeCommissioning.iotVerified}
                        onClick={() => handleAcceptCommissioning(activeCommissioning.id)}
                        className={cn(
                          "rounded-lg px-4 py-2 text-xs font-bold transition-colors",
                          activeCommissioning.iotVerified
                            ? "bg-emerald-600 text-white hover:bg-emerald-700"
                            : "cursor-not-allowed bg-slate-200 text-slate-500",
                        )}
                      >
                        Accept Handover &amp; Sync Serial Warranty
                      </button>
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 7: CC-03 FINANCE & UMKM TAX                           */}
            {/* ============================================================== */}
            {activeDiv === "cc03" && (
              <div className="space-y-5">
                {/* UMKM Tax Monthly Summary */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="rounded bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-700">
                        {isId ? "Modul Kustom" : "Custom Module"} · UMKM Tax Monthly Summary
                      </span>
                      <h2 className="mt-1 text-base font-bold text-slate-900">
                        {isId
                          ? "TAX-SBRN-2026-03-01 · Simulasi Transisi Pajak PP 55/2022 vs PKP"
                          : "TAX-SBRN-2026-03-01 · PP 55/2022 vs PKP Tax Transition Simulator"}
                      </h2>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {[
                        {
                          id: "pp55_final" as const,
                          label: isId ? "PP 55/2022 (0,5%)" : "PP 55/2022 (0.5%)",
                        },
                        {
                          id: "pkp_ppn11" as const,
                          label: isId ? "PKP PPN 11%" : "PKP VAT 11%",
                        },
                        { id: "pkp_pmk131" as const, label: "PMK 131/2024 (11/12)" },
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setTaxRegime(mode.id)}
                          className={cn(
                            "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                            taxRegime === mode.id
                              ? "bg-cyan-700 text-white"
                              : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100",
                          )}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Gross Revenue Slider & Presets */}
                  <div className="mt-4 grid gap-5 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-7">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor="monthly-gross-range"
                            className="text-xs font-semibold text-slate-700"
                          >
                            {isId
                              ? "Simulasi Omzet Bruto Bulan Berjalan (IDR)"
                              : "Monthly Gross Revenue Simulator (IDR)"}
                          </label>
                          <span className="font-mono text-base font-bold text-cyan-800">
                            {formatIdr(monthlyGrossIdr)}
                          </span>
                        </div>
                        <input
                          id="monthly-gross-range"
                          type="range"
                          min={100000000}
                          max={600000000}
                          step={5000000}
                          value={monthlyGrossIdr}
                          onChange={(e) => setMonthlyGrossIdr(Number(e.target.value))}
                          className="mt-3 w-full accent-cyan-700"
                        />
                        <div className="mt-2 flex flex-wrap gap-2">
                          {[177300000, 325000000, 480000000].map((preset) => (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => setMonthlyGrossIdr(preset)}
                              className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:border-cyan-400"
                            >
                              {formatCompactIdr(preset, lang)}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Cap Rp 4.8M Progress */}
                      <div className="rounded-lg border border-slate-200 bg-white p-4">
                        <div className="flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between">
                          <span className="font-semibold text-slate-700">
                            {isId
                              ? "Monitoring Ambang Batas UMKM PP 55/2022 (Rp 4,8 M/tahun)"
                              : "MSME Threshold Monitoring PP 55/2022 (IDR 4.8B/yr)"}
                          </span>
                          <span className="font-mono font-bold text-slate-900">
                            {formatCompactIdr(taxCalc.ytdProjected, lang)} ({taxCalc.capPct.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-600 to-amber-500 transition-all"
                            style={{ width: `${taxCalc.capPct}%` }}
                          />
                        </div>
                        {taxRegime === "pkp_pmk131" && (
                          <p className="mt-2 text-[11px] text-amber-700">
                            {isId
                              ? "PMK 131/2024: Tarif 12% × DPP Nilai Lain (11/12) = PPN Efektif 11% atas BKP non-mewah."
                              : "PMK 131/2024: 12% Rate × Other Tax Base (11/12) = Effective 11% VAT for non-luxury taxable goods."}
                          </p>
                        )}
                      </div>

                      {taxRegime !== "pp55_final" && (
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                          <div className="flex items-center justify-between text-xs">
                            <label htmlFor="ppn-input-range" className="font-semibold text-slate-700">
                              {isId
                                ? "Kredit PPN Masukan (Pembelian Komponen PKP)"
                                : "Input VAT Credit (PKP Component Purchases)"}
                            </label>
                            <span className="font-mono font-bold text-slate-900">
                              {formatIdr(ppnInputIdr)}
                            </span>
                          </div>
                          <input
                            id="ppn-input-range"
                            type="range"
                            min={0}
                            max={30000000}
                            step={500000}
                            value={ppnInputIdr}
                            onChange={(e) => setPpnInputIdr(Number(e.target.value))}
                            className="mt-2 w-full accent-amber-500"
                          />
                        </div>
                      )}
                    </div>

                    {/* Tax Payable Summary & NTPN */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {isId
                          ? "Rincian Pajak Terutang Bulan Maret 2026"
                          : "March 2026 Tax Payable Breakdown"}
                      </h3>
                      <dl className="mt-3 space-y-2.5 text-xs">
                        <div className="flex justify-between">
                          <dt className="text-slate-600">
                            {isId
                              ? "PPh Final UMKM 0,5% (PP 55/2022)"
                              : "MSME Final Tax 0.5% (PP 55/2022)"}
                          </dt>
                          <dd className="font-mono font-bold text-slate-900">
                            {formatIdr(taxCalc.pphFinal05)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600">
                            {isId
                              ? "PPN Keluaran (11% / Eff. 11%)"
                              : "Output VAT (11% / Eff. 11%)"}
                          </dt>
                          <dd className="font-mono text-slate-900">
                            {formatIdr(taxCalc.ppnOutput)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600">
                            {isId ? "(-) PPN Masukan" : "(-) Input VAT"}
                          </dt>
                          <dd className="font-mono text-emerald-700">
                            -{formatIdr(taxCalc.effectiveInput)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600">
                            {isId ? "PPN Kurang Bayar (Net)" : "Net VAT Payable"}
                          </dt>
                          <dd className="font-mono font-bold text-slate-900">
                            {formatIdr(taxCalc.netPpn)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600">
                            {isId
                              ? "PPh 21 TER Karyawan (16 SDM)"
                              : "Employee PPh 21 TER (16 Staff)"}
                          </dt>
                          <dd className="font-mono text-slate-900">
                            {formatIdr(taxCalc.pph21Only)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-600">
                            {isId
                              ? "PPh 23 Jasa Instalasi (2%)"
                              : "PPh 23 Installation Service (2%)"}
                          </dt>
                          <dd className="font-mono text-slate-900">
                            {formatIdr(taxCalc.pph23Jasa)}
                          </dd>
                        </div>
                        <div className="flex justify-between border-t border-slate-200 pt-2.5 text-sm">
                          <dt className="font-bold text-slate-900">
                            {isId ? "Total Pajak Terutang" : "Total Tax Payable"}
                          </dt>
                          <dd className="font-mono font-bold text-cyan-800">
                            {formatIdr(taxCalc.totalTaxPayable)}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-4 space-y-2 border-t border-slate-200 pt-3">
                        <label className="block text-[11px] font-semibold text-slate-700">
                          {isId
                            ? "Nomor NTPN e-Billing (16 Karakter)"
                            : "e-Billing NTPN Number (16 Chars)"}
                        </label>
                        <input
                          type="text"
                          value={ntpnInput}
                          onChange={(e) => setNtpnInput(e.target.value)}
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs text-slate-900 focus:border-cyan-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setTaxSubmitted((s) => !s)}
                          className={cn(
                            "w-full rounded-lg px-3 py-2 text-xs font-bold transition-colors",
                            taxSubmitted
                              ? "bg-emerald-600 text-white"
                              : "bg-cyan-700 text-white hover:bg-cyan-800",
                          )}
                        >
                          {taxSubmitted
                            ? "Status: Paid & Reported (Submitted)"
                            : isId
                              ? "Submit & Catat NTPN ke Buku Besar"
                              : "Submit & Post NTPN to General Ledger"}
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Cost Center Margin & Expense View */}
                <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold text-slate-900">
                    {isId
                      ? "Profit & Loss per Cost Center (8 Divisi · CC-01..CC-08)"
                      : "Profit & Loss by Cost Center (8 Divisions · CC-01..CC-08)"}
                  </h3>
                  <div className="sb-scroll mt-3 overflow-x-auto">
                    <table className="w-full min-w-[580px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                          <th className="py-2 pr-3">Cost Center</th>
                          <th className="py-2 px-3">{isId ? "Divisi" : "Division"}</th>
                          <th className="py-2 px-3 text-right">
                            {isId ? "Pendapatan (IDR)" : "Revenue (IDR)"}
                          </th>
                          <th className="py-2 px-3 text-right">
                            {isId ? "Beban Operasional & SDM" : "Operating & Payroll Expense"}
                          </th>
                          <th className="py-2 pl-3">
                            {isId ? "Keterangan Akun" : "Account Notes"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {COST_CENTER_PL.map((row) => (
                          <tr key={row.cc}>
                            <td className="py-2 pr-3 font-mono font-bold text-cyan-800">
                              {row.cc}
                            </td>
                            <td className="py-2 px-3 font-semibold text-slate-900">
                              {row.name[lang]}
                            </td>
                            <td className="py-2 px-3 text-right font-mono font-semibold text-emerald-700">
                              {row.revenue > 0 ? formatIdr(row.revenue) : "-"}
                            </td>
                            <td className="py-2 px-3 text-right font-mono text-slate-800">
                              {formatIdr(row.expense)}
                            </td>
                            <td className="py-2 pl-3 text-[11px] text-slate-500">
                              {row.note[lang]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            {/* ============================================================== */}
            {/* DIVISION 8: CC-02 HR & PAYROLL (16 EMPLOYEES)                  */}
            {/* ============================================================== */}
            {activeDiv === "cc02" && (
              <div className="space-y-5">
                {/* Payroll Summary Cards */}
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <span className="text-xs text-slate-500">
                      {isId ? "Total Gaji Pokok (16 SDM)" : "Total Base Salary (16 Staff)"}
                    </span>
                    <p className="mt-1.5 font-mono text-lg font-bold text-slate-900">
                      {formatIdr(payrollTotals.base)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {isId ? "+ Tunjangan Tetap" : "+ Fixed Allowances"}{" "}
                      {formatIdr(payrollTotals.allowance)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <span className="text-xs text-slate-500">
                      {isId ? "Total Bruto / Bulan" : "Total Gross / Month"}
                    </span>
                    <p className="mt-1.5 font-mono text-lg font-bold text-cyan-800">
                      {formatIdr(payrollTotals.gross)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {isId ? "8 Departemen · FY 2026" : "8 Departments · FY 2026"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <span className="text-xs text-slate-500">
                      {isId ? "BPJS Perusahaan (Kes + TK)" : "Employer BPJS (Health + Labor)"}
                    </span>
                    <p className="mt-1.5 font-mono text-lg font-bold text-amber-700">
                      {formatIdr(payrollTotals.bpjsCo)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Total CTC: {formatIdr(payrollTotals.gross + payrollTotals.bpjsCo)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <span className="text-xs text-slate-500">
                      {isId
                        ? "Est. Potongan BPJS + PPh 21 TER"
                        : "Est. BPJS + PPh 21 TER Deductions"}
                    </span>
                    <p className="mt-1.5 font-mono text-lg font-bold text-slate-900">
                      {formatIdr(payrollTotals.deductions)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {isId ? "Skema TER PP 58/2023" : "TER Scheme PP 58/2023"}
                    </p>
                  </div>
                </div>

                {/* Employee Roster + Selected Salary Slip */}
                <div className="grid gap-5 lg:grid-cols-12">
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-8">
                    <div className="flex flex-col gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                          Employee Master · SB-EMP-001..016
                        </span>
                        <h2 className="text-base font-bold text-slate-900">
                          {isId
                            ? "Daftar 16 Karyawan Lintas 8 Divisi"
                            : "16 Employees Across 8 Divisions"}
                        </h2>
                      </div>
                      <select
                        aria-label={isId ? "Filter divisi karyawan" : "Filter employee division"}
                        value={deptFilter}
                        onChange={(e) => setDeptFilter(e.target.value)}
                        className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 focus:border-cyan-500 focus:outline-none"
                      >
                        <option value="ALL">
                          {isId ? "Semua Divisi (16 SDM)" : "All Divisions (16 Staff)"}
                        </option>
                        <option value="CC-01">
                          {isId ? "CC-01 Direksi & QA/QC (2)" : "CC-01 Executive & QA/QC (2)"}
                        </option>
                        <option value="CC-02">CC-02 HR &amp; GA (1)</option>
                        <option value="CC-03">CC-03 Finance &amp; Tax (2)</option>
                        <option value="CC-04">CC-04 Purchasing (1)</option>
                        <option value="CC-05">CC-05 Warehouse (2)</option>
                        <option value="CC-06">CC-06 Manufacturing (4)</option>
                        <option value="CC-07">CC-07 Sales &amp; CRM (2)</option>
                        <option value="CC-08">CC-08 Field &amp; IoT (2)</option>
                      </select>
                    </div>

                    <div className="sb-scroll mt-3 overflow-x-auto">
                      <table className="w-full min-w-[600px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500">
                            <th className="py-2 pr-2">ID</th>
                            <th className="py-2 px-2">
                              {isId ? "Nama & Jabatan" : "Name & Role"}
                            </th>
                            <th className="py-2 px-2">{isId ? "Divisi" : "Division"}</th>
                            <th className="py-2 px-2">PTKP</th>
                            <th className="py-2 pl-2 text-right">
                              {isId ? "Bruto / Bln" : "Gross / Mo"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredEmployees.map((emp) => (
                            <tr
                              key={emp.id}
                              onClick={() => setSelectedEmpId(emp.id)}
                              className={cn(
                                "cursor-pointer transition-colors",
                                emp.id === selectedEmployee.id
                                  ? "bg-cyan-50/80"
                                  : "hover:bg-slate-50",
                              )}
                            >
                              <td className="py-2 pr-2 font-mono font-bold text-cyan-800">
                                {emp.id}
                              </td>
                              <td className="py-2 px-2">
                                <p className="font-semibold text-slate-900">{emp.name}</p>
                                <p className="text-[11px] text-slate-500">{emp.designation}</p>
                              </td>
                              <td className="py-2 px-2">
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                                  {emp.costCenter}
                                </span>
                              </td>
                              <td className="py-2 px-2 text-slate-600">{emp.statusPtkp[lang]}</td>
                              <td className="py-2 pl-2 text-right font-mono font-semibold text-slate-900">
                                {formatIdr(emp.grossIdr)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {/* Selected Employee Salary Slip Preview */}
                  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
                    <span className="font-mono text-[10px] font-bold uppercase text-cyan-700">
                      Salary Slip Breakdown · {selectedEmployee.id}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {selectedEmployee.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {selectedEmployee.designation} · {selectedEmployee.department[lang]}
                    </p>

                    <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-3 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-slate-500">Status &amp; PTKP</dt>
                        <dd className="font-semibold text-slate-900">
                          {selectedEmployee.statusPtkp[lang]}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-500">{isId ? "Gaji Pokok" : "Base Salary"}</dt>
                        <dd className="font-mono text-slate-900">
                          {formatIdr(selectedEmployee.baseIdr)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-500">
                          {isId ? "Tunjangan Tetap" : "Fixed Allowances"}
                        </dt>
                        <dd className="font-mono text-slate-900">
                          {formatIdr(selectedEmployee.allowanceIdr)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 pt-2">
                        <dt className="font-semibold text-slate-800">
                          {isId ? "Total Bruto" : "Total Gross"}
                        </dt>
                        <dd className="font-mono font-bold text-cyan-800">
                          {formatIdr(selectedEmployee.grossIdr)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-500">
                          {isId
                            ? "BPJS Perusahaan (4% Kes + TK)"
                            : "Employer BPJS (Health + Labor)"}
                        </dt>
                        <dd className="font-mono text-amber-700">
                          +{formatIdr(selectedEmployee.bpjsCompanyIdr)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-500">
                          {isId ? "Potongan BPJS + PPh 21 TER" : "BPJS + PPh 21 TER Deductions"}
                        </dt>
                        <dd className="font-mono text-rose-700">
                          -{formatIdr(selectedEmployee.deductionsIdr)}
                        </dd>
                      </div>
                      <div className="flex justify-between rounded-lg bg-emerald-50 p-2.5 text-sm">
                        <dt className="font-bold text-emerald-900">Take-Home Pay (Est.)</dt>
                        <dd className="font-mono font-bold text-emerald-800">
                          {formatIdr(selectedEmployee.grossIdr - selectedEmployee.deductionsIdr)}
                        </dd>
                      </div>
                    </dl>
                  </section>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      <PortfolioReturnPill slug="suryabeku-erp" />
    </div>
  );
}

export default SuryaBekuErpDemoPage;
