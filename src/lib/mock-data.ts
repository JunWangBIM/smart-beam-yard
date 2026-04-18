// ============================================================
// 智慧梁场管理平台 — 预设演示数据
// ============================================================

// ---------- 项目与订单 (M1) ----------
export const projects = [
  {
    id: "P001",
    name: "南环高架桥工程",
    owner: "市政建设投资集团有限公司",
    contractNo: "NHQJ-2025-087",
    manager: "李建国",
    phone: "138-0001-0001",
    address: "南环路K12+500 ~ K28+600",
    startDate: "2025-09-01",
    endDate: "2026-12-31",
    status: "生产中",
    totalBeams: 320,
    completedBeams: 187,
    contractAmount: 4800,
  },
  {
    id: "P002",
    name: "北部快速路改造",
    owner: "城投路桥建设有限公司",
    contractNo: "BPRD-2025-214",
    manager: "张伟",
    phone: "139-0002-0002",
    address: "北环快速路K5+200 ~ K18+900",
    startDate: "2025-11-15",
    endDate: "2027-03-31",
    status: "生产中",
    totalBeams: 210,
    completedBeams: 63,
    contractAmount: 3150,
  },
  {
    id: "P003",
    name: "东部连接线工程",
    owner: "东方基础设施建设集团",
    contractNo: "ECLK-2026-031",
    manager: "王芳",
    phone: "137-0003-0003",
    address: "东部连接线K0+000 ~ K9+800",
    startDate: "2026-03-01",
    endDate: "2027-06-30",
    status: "已签约",
    totalBeams: 128,
    completedBeams: 0,
    contractAmount: 1920,
  },
  {
    id: "P004",
    name: "中央大道立交工程",
    owner: "市交通委员会",
    contractNo: "CZJJ-2026-005",
    manager: "陈明",
    phone: "136-0004-0004",
    address: "中央大道K3+100立交节点",
    startDate: "2026-06-01",
    endDate: "2027-09-30",
    status: "洽谈中",
    totalBeams: 96,
    completedBeams: 0,
    contractAmount: 1440,
  },
];

export const orders = [
  // 南环高架桥
  {
    id: "O001",
    projectId: "P001",
    beamType: "T梁",
    span: 35,
    height: 2.0,
    width: 2.4,
    weight: 78,
    quantity: 180,
    priority: "紧急",
    deadline: "2026-08-31",
    status: "生产中",
    completedQty: 112,
    batches: [
      { no: 1, qty: 60, plannedDate: "2026-04-30", actualDate: "2026-04-28", status: "已交付" },
      { no: 2, qty: 60, plannedDate: "2026-06-15", actualDate: null, status: "生产中" },
      { no: 3, qty: 60, plannedDate: "2026-08-31", actualDate: null, status: "待生产" },
    ],
  },
  {
    id: "O002",
    projectId: "P001",
    beamType: "箱梁",
    span: 40,
    height: 2.2,
    width: 12.5,
    weight: 195,
    quantity: 140,
    priority: "正常",
    deadline: "2026-11-30",
    status: "生产中",
    completedQty: 75,
    batches: [
      { no: 1, qty: 50, plannedDate: "2026-05-31", actualDate: null, status: "生产中" },
      { no: 2, qty: 50, plannedDate: "2026-08-31", actualDate: null, status: "待生产" },
      { no: 3, qty: 40, plannedDate: "2026-11-30", actualDate: null, status: "待生产" },
    ],
  },
  // 北部快速路
  {
    id: "O003",
    projectId: "P002",
    beamType: "T梁",
    span: 30,
    height: 1.8,
    width: 2.0,
    weight: 58,
    quantity: 120,
    priority: "正常",
    deadline: "2026-09-30",
    status: "生产中",
    completedQty: 38,
    batches: [
      { no: 1, qty: 40, plannedDate: "2026-05-31", actualDate: null, status: "生产中" },
      { no: 2, qty: 40, plannedDate: "2026-07-31", actualDate: null, status: "待生产" },
      { no: 3, qty: 40, plannedDate: "2026-09-30", actualDate: null, status: "待生产" },
    ],
  },
  {
    id: "O004",
    projectId: "P002",
    beamType: "π梁",
    span: 25,
    height: 1.5,
    width: 4.8,
    weight: 42,
    quantity: 90,
    priority: "可延期",
    deadline: "2026-12-31",
    status: "排产中",
    completedQty: 25,
    batches: [
      { no: 1, qty: 30, plannedDate: "2026-06-30", actualDate: null, status: "排产中" },
      { no: 2, qty: 30, plannedDate: "2026-09-30", actualDate: null, status: "待生产" },
      { no: 3, qty: 30, plannedDate: "2026-12-31", actualDate: null, status: "待生产" },
    ],
  },
  // 东部连接线
  {
    id: "O005",
    projectId: "P003",
    beamType: "T梁",
    span: 35,
    height: 2.0,
    width: 2.4,
    weight: 78,
    quantity: 128,
    priority: "正常",
    deadline: "2027-04-30",
    status: "待排产",
    completedQty: 0,
    batches: [
      { no: 1, qty: 45, plannedDate: "2026-09-30", actualDate: null, status: "待排产" },
      { no: 2, qty: 45, plannedDate: "2027-01-31", actualDate: null, status: "待排产" },
      { no: 3, qty: 38, plannedDate: "2027-04-30", actualDate: null, status: "待排产" },
    ],
  },
];

// ---------- 台座与生产计划 (M2) ----------
export const pedestals = [
  { id: "PS01", zone: "北区", status: "生产中", currentBeam: "NHB-T35-K3+520-0023", process: "养护中", completion: 72, project: "P001" },
  { id: "PS02", zone: "北区", status: "生产中", currentBeam: "NHB-T35-K3+540-0024", process: "混凝土浇筑", completion: 55, project: "P001" },
  { id: "PS03", zone: "北区", status: "生产中", currentBeam: "NHB-T35-K3+560-0025", process: "钢筋绑扎", completion: 28, project: "P001" },
  { id: "PS04", zone: "北区", status: "生产中", currentBeam: "NHB-BX40-K5+100-0041", process: "张拉完成", completion: 65, project: "P001" },
  { id: "PS05", zone: "北区", status: "生产中", currentBeam: "NHB-BX40-K5+120-0042", process: "养护中", completion: 80, project: "P001" },
  { id: "PS06", zone: "北区", status: "空闲", currentBeam: null, process: null, completion: 0, project: null },
  { id: "PS07", zone: "北区", status: "维护", currentBeam: null, process: "设备检修", completion: 0, project: null },
  { id: "PS08", zone: "北区", status: "生产中", currentBeam: "BPR-T30-K6+200-0011", process: "侧模安装", completion: 35, project: "P002" },
  { id: "PS09", zone: "南区", status: "生产中", currentBeam: "BPR-T30-K6+220-0012", process: "钢绞线穿束", completion: 45, project: "P002" },
  { id: "PS10", zone: "南区", status: "生产中", currentBeam: "BPR-T30-K6+240-0013", process: "整体张拉", completion: 52, project: "P002" },
  { id: "PS11", zone: "南区", status: "生产中", currentBeam: "NHB-T35-K4+100-0031", process: "拆模凿毛", completion: 88, project: "P001" },
  { id: "PS12", zone: "南区", status: "生产中", currentBeam: "NHB-T35-K4+120-0032", process: "放张", completion: 85, project: "P001" },
  { id: "PS13", zone: "南区", status: "空闲", currentBeam: null, process: null, completion: 0, project: null },
  { id: "PS14", zone: "南区", status: "生产中", currentBeam: "BPR-PI25-K7+100-0005", process: "底模安装", completion: 12, project: "P002" },
  { id: "PS15", zone: "南区", status: "生产中", currentBeam: "BPR-PI25-K7+120-0006", process: "钢筋加工", completion: 20, project: "P002" },
];

export const ganttData = [
  // 台座PS01的任务
  { pedestalId: "PS01", batchId: "B001", project: "南环高架桥", beamType: "T35梁", startDay: 0, duration: 11, color: "#3b82f6", status: "生产中" },
  { pedestalId: "PS01", batchId: "B001b", project: "南环高架桥", beamType: "T35梁", startDay: 12, duration: 11, color: "#3b82f6", status: "计划" },
  { pedestalId: "PS02", batchId: "B002", project: "南环高架桥", beamType: "T35梁", startDay: 2, duration: 11, color: "#3b82f6", status: "生产中" },
  { pedestalId: "PS02", batchId: "B002b", project: "南环高架桥", beamType: "T35梁", startDay: 14, duration: 11, color: "#3b82f6", status: "计划" },
  { pedestalId: "PS03", batchId: "B003", project: "南环高架桥", beamType: "T35梁", startDay: 3, duration: 11, color: "#3b82f6", status: "生产中" },
  { pedestalId: "PS04", batchId: "B004", project: "南环高架桥", beamType: "箱40梁", startDay: 1, duration: 14, color: "#8b5cf6", status: "生产中" },
  { pedestalId: "PS04", batchId: "B004b", project: "南环高架桥", beamType: "箱40梁", startDay: 16, duration: 14, color: "#8b5cf6", status: "计划" },
  { pedestalId: "PS05", batchId: "B005", project: "南环高架桥", beamType: "箱40梁", startDay: 0, duration: 14, color: "#8b5cf6", status: "生产中" },
  { pedestalId: "PS08", batchId: "B008", project: "北部快速路", beamType: "T30梁", startDay: 4, duration: 11, color: "#10b981", status: "生产中" },
  { pedestalId: "PS09", batchId: "B009", project: "北部快速路", beamType: "T30梁", startDay: 2, duration: 11, color: "#10b981", status: "生产中" },
  { pedestalId: "PS10", batchId: "B010", project: "北部快速路", beamType: "T30梁", startDay: 3, duration: 11, color: "#10b981", status: "生产中" },
  { pedestalId: "PS11", batchId: "B011", project: "南环高架桥", beamType: "T35梁", startDay: 0, duration: 11, color: "#3b82f6", status: "生产中" },
  { pedestalId: "PS12", batchId: "B012", project: "南环高架桥", beamType: "T35梁", startDay: 1, duration: 11, color: "#3b82f6", status: "生产中" },
  { pedestalId: "PS14", batchId: "B014", project: "北部快速路", beamType: "π25梁", startDay: 5, duration: 11, color: "#f59e0b", status: "生产中" },
  { pedestalId: "PS15", batchId: "B015", project: "北部快速路", beamType: "π25梁", startDay: 6, duration: 11, color: "#f59e0b", status: "生产中" },
];

// ---------- 梁片进度 (M3) ----------
export const beams = [
  { id: "NHB-T35-K3+520-0023", projectId: "P001", orderId: "O001", pedestalId: "PS01", status: "养护中", processStep: 9, totalSteps: 13, plannedDone: "2026-04-28", estimatedDone: "2026-04-26", delayed: false },
  { id: "NHB-T35-K3+540-0024", projectId: "P001", orderId: "O001", pedestalId: "PS02", status: "浇筑中", processStep: 8, totalSteps: 13, plannedDone: "2026-04-30", estimatedDone: "2026-04-30", delayed: false },
  { id: "NHB-T35-K3+560-0025", projectId: "P001", orderId: "O001", pedestalId: "PS03", status: "钢筋绑扎中", processStep: 3, totalSteps: 13, plannedDone: "2026-05-06", estimatedDone: "2026-05-08", delayed: true },
  { id: "NHB-BX40-K5+100-0041", projectId: "P001", orderId: "O002", pedestalId: "PS04", status: "张拉完成", processStep: 7, totalSteps: 13, plannedDone: "2026-05-01", estimatedDone: "2026-05-01", delayed: false },
  { id: "NHB-BX40-K5+120-0042", projectId: "P001", orderId: "O002", pedestalId: "PS05", status: "养护中", processStep: 9, totalSteps: 13, plannedDone: "2026-04-29", estimatedDone: "2026-04-28", delayed: false },
  { id: "NHB-T35-K4+100-0031", projectId: "P001", orderId: "O001", pedestalId: "PS11", status: "拆模凿毛", processStep: 12, totalSteps: 13, plannedDone: "2026-04-22", estimatedDone: "2026-04-23", delayed: true },
  { id: "NHB-T35-K4+120-0032", projectId: "P001", orderId: "O001", pedestalId: "PS12", status: "放张", processStep: 11, totalSteps: 13, plannedDone: "2026-04-24", estimatedDone: "2026-04-24", delayed: false },
  { id: "BPR-T30-K6+200-0011", projectId: "P002", orderId: "O003", pedestalId: "PS08", status: "侧模安装中", processStep: 5, totalSteps: 13, plannedDone: "2026-05-02", estimatedDone: "2026-05-02", delayed: false },
  { id: "BPR-T30-K6+220-0012", projectId: "P002", orderId: "O003", pedestalId: "PS09", status: "穿束预紧", processStep: 6, totalSteps: 13, plannedDone: "2026-04-28", estimatedDone: "2026-04-29", delayed: true },
  { id: "BPR-T30-K6+240-0013", projectId: "P002", orderId: "O003", pedestalId: "PS10", status: "整体张拉", processStep: 7, totalSteps: 13, plannedDone: "2026-04-30", estimatedDone: "2026-04-30", delayed: false },
  { id: "BPR-PI25-K7+100-0005", projectId: "P002", orderId: "O004", pedestalId: "PS14", status: "底模安装中", processStep: 1, totalSteps: 13, plannedDone: "2026-05-10", estimatedDone: "2026-05-10", delayed: false },
  { id: "BPR-PI25-K7+120-0006", projectId: "P002", orderId: "O004", pedestalId: "PS15", status: "钢筋加工", processStep: 2, totalSteps: 13, plannedDone: "2026-05-12", estimatedDone: "2026-05-12", delayed: false },
  // 已完成入存梁区
  { id: "NHB-T35-K3+100-0001", projectId: "P001", orderId: "O001", pedestalId: null, status: "存梁区", processStep: 13, totalSteps: 13, plannedDone: "2026-03-20", estimatedDone: "2026-03-20", delayed: false },
  { id: "NHB-T35-K3+120-0002", projectId: "P001", orderId: "O001", pedestalId: null, status: "存梁区", processStep: 13, totalSteps: 13, plannedDone: "2026-03-22", estimatedDone: "2026-03-21", delayed: false },
  { id: "NHB-T35-K3+140-0003", projectId: "P001", orderId: "O001", pedestalId: null, status: "待运输", processStep: 13, totalSteps: 13, plannedDone: "2026-03-25", estimatedDone: "2026-03-25", delayed: false },
];

export const processSteps = [
  { no: 1, name: "底模安装", stdHours: 6, workers: 4, equipment: "龙门吊" },
  { no: 2, name: "钢筋加工", stdHours: 8, workers: 2, equipment: "数控钢筋设备" },
  { no: 3, name: "钢筋绑扎+预埋件", stdHours: 16, workers: 10, equipment: "胎架、龙门吊" },
  { no: 4, name: "保护层垫块", stdHours: 4, workers: 2, equipment: "手工" },
  { no: 5, name: "侧模安装及止浆", stdHours: 6, workers: 4, equipment: "模板系统" },
  { no: 6, name: "钢绞线穿束预紧", stdHours: 6, workers: 4, equipment: "千斤顶" },
  { no: 7, name: "整体张拉", stdHours: 2, workers: 4, equipment: "千斤顶、油泵" },
  { no: 8, name: "混凝土浇筑振捣", stdHours: 7, workers: 8, equipment: "罐车、龙门吊" },
  { no: 9, name: "覆面养护", stdHours: 8, workers: 2, equipment: "喷淋系统" },
  { no: 10, name: "养护(至放张强度)", stdHours: 168, workers: 1, equipment: "喷淋系统" },
  { no: 11, name: "放张", stdHours: 2, workers: 3, equipment: "切割机" },
  { no: 12, name: "拆模与凿毛", stdHours: 6, workers: 4, equipment: "龙门吊、电锤" },
  { no: 13, name: "出梁与转运", stdHours: 6, workers: 4, equipment: "龙门吊" },
];

export const bottleneckData = [
  { process: "钢筋绑扎", waitHours: 8.2, processHours: 3.1, status: "瓶颈", beamCount: 4 },
  { process: "养护", waitHours: 2.0, processHours: 168, status: "正常", beamCount: 8 },
  { process: "整体张拉", waitHours: 6.5, processHours: 2.0, status: "瓶颈", beamCount: 3 },
  { process: "混凝土浇筑", waitHours: 3.2, processHours: 7.0, status: "正常", beamCount: 5 },
  { process: "拆模凿毛", waitHours: 4.8, processHours: 6.0, status: "注意", beamCount: 2 },
  { process: "出梁转运", waitHours: 5.9, processHours: 6.0, status: "注意", beamCount: 3 },
];

// ---------- 产量统计 ----------
export const productionStats = [
  { month: "1月", planned: 28, actual: 26 },
  { month: "2月", planned: 25, actual: 24 },
  { month: "3月", planned: 32, actual: 35 },
  { month: "4月", planned: 30, actual: 28 },
  { month: "5月", planned: 35, actual: 0 },
  { month: "6月", planned: 38, actual: 0 },
];

export const dailyProgress = [
  { date: "4/12", completed: 4, planned: 4 },
  { date: "4/13", completed: 3, planned: 4 },
  { date: "4/14", completed: 5, planned: 4 },
  { date: "4/15", completed: 4, planned: 4 },
  { date: "4/16", completed: 2, planned: 4 },
  { date: "4/17", completed: 4, planned: 4 },
  { date: "4/18", completed: 3, planned: 4 },
];

// ---------- 质量管理 (M4) ----------
export const tensioningRecords = [
  {
    id: "TN001",
    beamId: "NHB-BX40-K5+100-0041",
    date: "2026-04-14",
    operator: "刘师傅",
    pedestalId: "PS04",
    strandData: [
      { no: 1, force: 1396, pressure: 28.5, actualElong: 128.5, designElong: 126.0, deviation: 2.0 },
      { no: 2, force: 1392, pressure: 28.4, actualElong: 127.2, designElong: 126.0, deviation: 1.0 },
      { no: 3, force: 1398, pressure: 28.6, actualElong: 129.0, designElong: 126.0, deviation: 2.4 },
      { no: 4, force: 1385, pressure: 28.2, actualElong: 125.1, designElong: 126.0, deviation: -0.7 },
    ],
    result: "合格",
  },
  {
    id: "TN002",
    beamId: "NHB-T35-K3+520-0023",
    date: "2026-04-10",
    operator: "王师傅",
    pedestalId: "PS01",
    strandData: [
      { no: 1, force: 1388, pressure: 28.3, actualElong: 109.2, designElong: 108.5, deviation: 0.6 },
      { no: 2, force: 1401, pressure: 28.7, actualElong: 110.8, designElong: 108.5, deviation: 2.1 },
      { no: 3, force: 1376, pressure: 28.0, actualElong: 106.3, designElong: 108.5, deviation: -2.0 },
    ],
    result: "合格",
  },
  {
    id: "TN003",
    beamId: "NHB-T35-K3+560-0025",
    date: "2026-04-16",
    operator: "刘师傅",
    pedestalId: "PS03",
    strandData: [
      { no: 1, force: 1359, pressure: 27.7, actualElong: 102.0, designElong: 108.5, deviation: -6.0 },
      { no: 2, force: 1362, pressure: 27.8, actualElong: 103.5, designElong: 108.5, deviation: -4.6 },
    ],
    result: "待复核",
  },
];

export const concreteTests = [
  { id: "CT001", beamId: "NHB-T35-K3+520-0023", batchDate: "2026-04-10", age28: 52.3, age56: 58.1, designStrength: 50, releaseStrength: 42, passed: true },
  { id: "CT002", beamId: "NHB-BX40-K5+100-0041", batchDate: "2026-04-13", age28: 54.7, age56: null, designStrength: 55, releaseStrength: 45, passed: true },
  { id: "CT003", beamId: "NHB-T35-K3+540-0024", batchDate: "2026-04-15", age28: null, age56: null, designStrength: 50, releaseStrength: 42, passed: null },
  { id: "CT004", beamId: "BPR-T30-K6+200-0011", batchDate: "2026-04-10", age28: 48.9, age56: null, designStrength: 48, releaseStrength: 40, passed: true },
  { id: "CT005", beamId: "BPR-T30-K6+220-0012", batchDate: "2026-04-08", age28: 51.2, age56: 56.8, designStrength: 48, releaseStrength: 40, passed: true },
];

export const defects = [
  { id: "D001", beamId: "NHB-T35-K4+100-0031", type: "蜂窝麻面", location: "北侧面距梁端2.1m处", area: 68, severity: "轻微", detectedBy: "AI检测", status: "修补中", date: "2026-04-20" },
  { id: "D002", beamId: "NHB-T35-K3+560-0025", type: "尺寸偏差", location: "梁端截面高度", area: null, severity: "一般", detectedBy: "人工检查", status: "已处理", date: "2026-04-17" },
  { id: "D003", beamId: "BPR-T30-K6+220-0012", type: "裂缝", location: "底板跨中", area: null, severity: "注意", detectedBy: "人工检查", status: "评估中", date: "2026-04-18" },
  { id: "D004", beamId: "NHB-BX40-K5+120-0042", type: "蜂窝麻面", location: "南侧面距梁端1.5m处", area: 45, severity: "轻微", detectedBy: "AI检测", status: "已修补", date: "2026-04-15" },
];

export const qualityStats = [
  { month: "1月", qualified: 24, unqualified: 2, rework: 1 },
  { month: "2月", qualified: 22, unqualified: 2, rework: 0 },
  { month: "3月", qualified: 33, unqualified: 2, rework: 1 },
  { month: "4月", qualified: 25, unqualified: 3, rework: 2 },
];

export const defectTypes = [
  { type: "蜂窝麻面", count: 8, pct: 42 },
  { type: "尺寸偏差", count: 5, pct: 26 },
  { type: "裂缝", count: 3, pct: 16 },
  { type: "露筋", count: 2, pct: 11 },
  { type: "其他", count: 1, pct: 5 },
];

// ---------- 安全管理 (M5) ----------
export const safetyAlerts = [
  { id: "SA001", type: "未戴安全帽", camera: "摄像头-北区-03", time: "2026-04-18 09:23:41", location: "北区钢筋绑扎区", severity: "高", status: "已处理", operator: "安全员张明", screenshot: null },
  { id: "SA002", type: "未授权进入", camera: "摄像头-张拉区-01", time: "2026-04-18 10:15:22", location: "张拉作业禁区", severity: "紧急", status: "已处理", operator: "安全员李华", screenshot: null },
  { id: "SA003", type: "危险行为", camera: "摄像头-龙门吊-02", time: "2026-04-17 14:38:05", location: "龙门吊运行区", severity: "高", status: "已处理", operator: "安全员张明", screenshot: null },
  { id: "SA004", type: "未戴安全帽", camera: "摄像头-南区-05", time: "2026-04-17 08:55:13", location: "南区浇筑区", severity: "中", status: "已处理", operator: "安全员陈平", screenshot: null },
  { id: "SA005", type: "未戴安全帽", camera: "摄像头-北区-01", time: "2026-04-18 14:02:57", location: "北区材料堆放区", severity: "中", status: "待处理", operator: null, screenshot: null },
  { id: "SA006", type: "人员跌倒", camera: "摄像头-通道-02", time: "2026-04-16 16:43:29", location: "场区通道", severity: "高", status: "已处理", operator: "安全员李华", screenshot: null },
];

export const safetyStats = [
  { month: "1月", helmet: 3, intrusion: 1, danger: 2, fall: 0 },
  { month: "2月", helmet: 2, intrusion: 0, danger: 1, fall: 1 },
  { month: "3月", helmet: 4, intrusion: 2, danger: 1, fall: 0 },
  { month: "4月", helmet: 5, intrusion: 1, danger: 1, fall: 1 },
];

export const hazardItems = [
  { id: "HZ001", type: "设备隐患", description: "北区3号龙门吊行走轨道有松动螺栓", level: "高", deadline: "2026-04-20", status: "整改中", responsible: "设备主管吴强" },
  { id: "HZ002", type: "用电安全", description: "配电箱盖板破损，需更换", level: "中", deadline: "2026-04-22", status: "已整改", responsible: "电工班长赵磊" },
  { id: "HZ003", type: "临时用电", description: "南区养护区电缆裸露", level: "高", deadline: "2026-04-19", status: "整改中", responsible: "电工班长赵磊" },
  { id: "HZ004", type: "消防安全", description: "材料堆放区灭火器超期未检", level: "中", deadline: "2026-04-25", status: "待整改", responsible: "安全员陈平" },
];

// ---------- 数字孪生 (M7) ----------
export const cameraList = [
  { id: "CAM01", name: "北区龙门吊-01", zone: "北区", x: 120, y: 80, status: "正常", hasAlert: false },
  { id: "CAM02", name: "北区钢筋区-03", zone: "北区", x: 200, y: 150, status: "告警", hasAlert: true },
  { id: "CAM03", name: "张拉作业区-01", zone: "北区", x: 350, y: 100, status: "正常", hasAlert: false },
  { id: "CAM04", name: "南区浇筑区-05", zone: "南区", x: 150, y: 300, status: "正常", hasAlert: false },
  { id: "CAM05", name: "存梁区全景-01", zone: "存梁区", x: 500, y: 200, status: "正常", hasAlert: false },
  { id: "CAM06", name: "场区入口-02", zone: "入口", x: 50, y: 220, status: "正常", hasAlert: false },
];

export const storageGrid = (() => {
  const grid = [];
  const rows = 8;
  const cols = 12;
  const statuses = ["空闲", "空闲", "空闲", "占用", "占用", "待运输"];
  const projects = [null, null, null, "P001", "P002", "P001"];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = Math.floor(Math.random() * 6);
      const hasBeam = r * cols + c < 52;
      grid.push({
        id: `S${String(r + 1).padStart(2, "0")}-${String(c + 1).padStart(2, "0")}`,
        row: r,
        col: c,
        status: hasBeam ? (r < 3 ? "占用" : r < 6 ? "待运输" : "空闲") : "空闲",
        projectId: hasBeam ? (r < 4 ? "P001" : "P002") : null,
        beamId: hasBeam ? `BEAM-${r * cols + c + 1}` : null,
      });
    }
  }
  return grid;
})();

// ---------- 综合 KPI ----------
export const kpiData = {
  todayProduced: 4,
  todayTarget: 4,
  weekProduced: 23,
  monthProduced: 28,
  pedestalUtilization: 73,
  storageUtilization: 54,
  todayAlerts: 2,
  pendingAlerts: 1,
  deliveryOnTimeRate: 94.2,
  qualityPassRate: 97.8,
  totalBeamsInYard: 52,
  bottleneckProcess: "钢筋绑扎 / 整体张拉",
};
