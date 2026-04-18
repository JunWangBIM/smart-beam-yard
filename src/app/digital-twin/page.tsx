"use client";
import Header from "@/components/layout/Header";
import { pedestals, storageGrid, cameraList, kpiData, projects } from "@/lib/mock-data";
import { useState } from "react";
import { Box, Camera, Activity, Gauge, AlertTriangle, Maximize2 } from "lucide-react";
import clsx from "clsx";

const PEDESTAL_STATUS_COLOR: Record<string, string> = {
  "生产中": "#3b82f6",
  "空闲": "#334155",
  "维护": "#f59e0b",
  "停用": "#1e293b",
};

const STORAGE_COLOR: Record<string, string> = {
  "占用": "#3b82f6",
  "待运输": "#f59e0b",
  "空闲": "#1e293b",
};

export default function DigitalTwinPage() {
  const [hoveredPedestal, setHoveredPedestal] = useState<string | null>(null);
  const [hoveredStorage, setHoveredStorage] = useState<string | null>(null);
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"2d" | "overview">("2d");

  const northPedestals = pedestals.filter(p => p.zone === "北区");
  const southPedestals = pedestals.filter(p => p.zone === "南区");

  const hoveredPed = pedestals.find(p => p.id === hoveredPedestal);
  const hoveredStor = storageGrid.find(s => s.id === hoveredStorage);
  const selCamera = cameraList.find(c => c.id === selectedCamera);

  const storageRows = 8;
  const storageCols = 12;
  const occupiedCount = storageGrid.filter(s => s.status !== "空闲").length;
  const deliveryCount = storageGrid.filter(s => s.status === "待运输").length;

  return (
    <div className="min-h-screen">
      <Header title="数字孪生可视化" subtitle="M7 · 梁场三维俯视图 · 台座实时状态 · 摄像头集成" />
      <div className="p-6 space-y-5">

        {/* KPI 条 */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "今日在产", value: `${kpiData.todayProduced}/${kpiData.todayTarget}`, unit: "片", color: "text-blue-400" },
            { label: "台座利用率", value: `${kpiData.pedestalUtilization}%`, unit: "", color: "text-violet-400" },
            { label: "存梁区饱和度", value: `${kpiData.storageUtilization}%`, unit: "", color: "text-emerald-400" },
            { label: "今日安全事件", value: kpiData.todayAlerts, unit: "条", color: kpiData.todayAlerts > 0 ? "text-red-400" : "text-emerald-400" },
            { label: "交付完成率", value: `${kpiData.deliveryOnTimeRate}%`, unit: "", color: "text-yellow-400" },
            { label: "当前瓶颈", value: "钢筋绑扎", unit: "", color: "text-orange-400" },
          ].map(item => (
            <div key={item.label} className="card py-3 text-center">
              <p className="text-[10px] text-dark-400">{item.label}</p>
              <p className={clsx("text-lg font-bold tabular-nums mt-0.5", item.color)}>{item.value}<span className="text-xs text-dark-500 ml-0.5">{item.unit}</span></p>
            </div>
          ))}
        </div>

        {/* 视图切换 */}
        <div className="flex gap-2">
          {[{ key: "2d", label: "梁场俯视图" }, { key: "overview", label: "综合看板" }].map(v => (
            <button
              key={v.key}
              onClick={() => setViewMode(v.key as typeof viewMode)}
              className={clsx("px-4 py-2 rounded-lg text-sm transition-all", viewMode === v.key ? "bg-blue-600 text-white" : "bg-dark-800 text-dark-300 hover:bg-dark-700")}
            >
              {v.label}
            </button>
          ))}
        </div>

        {viewMode === "2d" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            {/* 主视图 */}
            <div className="lg:col-span-3 card overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Box size={14} className="text-blue-400" /> 梁场俯视平面图
                </h3>
                <div className="flex gap-3 text-[10px] flex-wrap">
                  {Object.entries(PEDESTAL_STATUS_COLOR).map(([status, color]) => (
                    <div key={status} className="flex items-center gap-1">
                      <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }} />
                      <span className="text-dark-400">{status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 场地平面图 */}
              <div className="bg-dark-950 rounded-xl p-4 border border-dark-800 overflow-auto">
                <svg width="100%" viewBox="0 0 800 460" className="block" style={{ minWidth: 600 }}>
                  {/* 背景网格 */}
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="800" height="460" fill="url(#grid)" />

                  {/* 场地边界 */}
                  <rect x="10" y="10" width="780" height="440" fill="none" stroke="#334155" strokeWidth="1.5" rx="4" />

                  {/* 道路 */}
                  <rect x="260" y="10" width="30" height="440" fill="#0f172a" opacity="0.8" />
                  <text x="275" y="235" textAnchor="middle" fontSize="9" fill="#475569" transform="rotate(-90, 275, 235)">主通道</text>

                  {/* 北区标签 */}
                  <text x="130" y="28" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600">北 区（生产台座区）</text>
                  {/* 南区标签 */}
                  <text x="130" y="248" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600">南 区（生产台座区）</text>

                  {/* 北区台座 — 2行×4列 */}
                  {northPedestals.map((p, i) => {
                    const col = i % 4;
                    const row = Math.floor(i / 4);
                    const x = 30 + col * 58;
                    const y = 40 + row * 85;
                    const color = PEDESTAL_STATUS_COLOR[p.status] || "#334155";
                    const hovered = hoveredPedestal === p.id;
                    return (
                      <g key={p.id} onMouseEnter={() => setHoveredPedestal(p.id)} onMouseLeave={() => setHoveredPedestal(null)} style={{ cursor: "pointer" }}>
                        <rect x={x} y={y} width="50" height="75" rx="4" fill={color} opacity={hovered ? 1 : 0.8} stroke={hovered ? "#fff" : color} strokeWidth={hovered ? 1.5 : 0} />
                        <text x={x + 25} y={y + 18} textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="600">{p.id}</text>
                        {p.completion > 0 && (
                          <>
                            <rect x={x + 4} y={y + 55} width="42" height="5" rx="2" fill="#0f172a" />
                            <rect x={x + 4} y={y + 55} width={42 * p.completion / 100} height="5" rx="2" fill="#60a5fa" />
                            <text x={x + 25} y={y + 48} textAnchor="middle" fontSize="7" fill="#64748b">{p.completion}%</text>
                          </>
                        )}
                        {p.process && (
                          <text x={x + 25} y={y + 32} textAnchor="middle" fontSize="7" fill="#94a3b8" width="48">
                            {p.process.slice(0, 4)}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* 南区台座 */}
                  {southPedestals.map((p, i) => {
                    const col = i % 4;
                    const row = Math.floor(i / 4);
                    const x = 30 + col * 58;
                    const y = 260 + row * 85;
                    const color = PEDESTAL_STATUS_COLOR[p.status] || "#334155";
                    const hovered = hoveredPedestal === p.id;
                    return (
                      <g key={p.id} onMouseEnter={() => setHoveredPedestal(p.id)} onMouseLeave={() => setHoveredPedestal(null)} style={{ cursor: "pointer" }}>
                        <rect x={x} y={y} width="50" height="75" rx="4" fill={color} opacity={hovered ? 1 : 0.8} stroke={hovered ? "#fff" : color} strokeWidth={hovered ? 1.5 : 0} />
                        <text x={x + 25} y={y + 18} textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="600">{p.id}</text>
                        {p.completion > 0 && (
                          <>
                            <rect x={x + 4} y={y + 55} width="42" height="5" rx="2" fill="#0f172a" />
                            <rect x={x + 4} y={y + 55} width={42 * p.completion / 100} height="5" rx="2" fill="#60a5fa" />
                            <text x={x + 25} y={y + 48} textAnchor="middle" fontSize="7" fill="#64748b">{p.completion}%</text>
                          </>
                        )}
                        {p.process && (
                          <text x={x + 25} y={y + 32} textAnchor="middle" fontSize="7" fill="#94a3b8">
                            {p.process.slice(0, 4)}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* 存梁区 */}
                  <rect x="305" y="40" width="290" height="200" fill="#0c1322" rx="4" stroke="#1e3a5f" strokeWidth="1" />
                  <text x="450" y="55" textAnchor="middle" fontSize="11" fill="#1d4ed8" fontWeight="600">存 梁 区</text>
                  <text x="450" y="68" textAnchor="middle" fontSize="9" fill="#1e40af">{occupiedCount}/{storageGrid.length} 占用 · {deliveryCount} 待运输</text>
                  {storageGrid.slice(0, storageRows * storageCols).map((cell) => {
                    const cw = 18, ch = 14, gap = 3;
                    const cx = 310 + cell.col * (cw + gap);
                    const cy = 80 + cell.row * (ch + gap);
                    const color = STORAGE_COLOR[cell.status] || "#1e293b";
                    const hovered = hoveredStorage === cell.id;
                    return (
                      <rect
                        key={cell.id}
                        x={cx} y={cy} width={cw} height={ch} rx="1"
                        fill={color} opacity={hovered ? 1 : 0.85}
                        stroke={hovered ? "#fff" : "transparent"} strokeWidth="0.5"
                        onMouseEnter={() => setHoveredStorage(cell.id)}
                        onMouseLeave={() => setHoveredStorage(null)}
                        style={{ cursor: "pointer" }}
                      />
                    );
                  })}

                  {/* 摄像头图标 */}
                  {cameraList.map(cam => (
                    <g
                      key={cam.id}
                      transform={`translate(${cam.x}, ${cam.y})`}
                      onClick={() => setSelectedCamera(selectedCamera === cam.id ? null : cam.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <circle r="8" fill={cam.hasAlert ? "#ef4444" : "#1e40af"} opacity="0.9" />
                      <circle r="8" fill="none" stroke={cam.hasAlert ? "#ef4444" : "#3b82f6"} strokeWidth="1.5" className={cam.hasAlert ? "animate-pulse" : ""} />
                      <text textAnchor="middle" dominantBaseline="middle" fontSize="8" fill="white">📷</text>
                    </g>
                  ))}

                  {/* 办公区 */}
                  <rect x="620" y="40" width="160" height="80" fill="#0c1a2e" rx="4" stroke="#1e3a5f" strokeWidth="1" />
                  <text x="700" y="75" textAnchor="middle" fontSize="10" fill="#1d4ed8">办公区</text>

                  {/* 材料堆放区 */}
                  <rect x="620" y="140" width="160" height="80" fill="#0c1a1a" rx="4" stroke="#1e3a2e" strokeWidth="1" />
                  <text x="700" y="175" textAnchor="middle" fontSize="10" fill="#14532d">材料堆放区</text>

                  {/* 进出口 */}
                  <rect x="10" y="210" width="20" height="40" fill="#1e3a8a" rx="2" />
                  <text x="20" y="215" textAnchor="middle" fontSize="8" fill="#60a5fa">入</text>
                  <text x="20" y="245" textAnchor="middle" fontSize="8" fill="#60a5fa">出</text>

                  {/* 龙门吊轨道示意 */}
                  <line x1="10" y1="20" x2="255" y2="20" stroke="#0ea5e9" strokeWidth="0.8" strokeDasharray="6,4" opacity="0.4" />
                  <text x="130" y="18" textAnchor="middle" fontSize="7" fill="#0ea5e9" opacity="0.6">— 龙门吊轨道 —</text>
                </svg>
              </div>
            </div>

            {/* 右侧信息面板 */}
            <div className="space-y-4">
              {/* 台座悬浮信息 */}
              <div className="card">
                <h4 className="text-xs font-medium text-dark-400 mb-2 uppercase tracking-wide">台座详情</h4>
                {hoveredPed ? (
                  <div className="space-y-1.5">
                    <div className="text-sm font-bold text-white">{hoveredPed.id}</div>
                    <div className="text-xs space-y-1 text-dark-300">
                      <div>区域：<span className="text-white">{hoveredPed.zone}</span></div>
                      <div>状态：<span className={hoveredPed.status === "生产中" ? "text-blue-400" : hoveredPed.status === "维护" ? "text-orange-400" : "text-dark-400"}>{hoveredPed.status}</span></div>
                      {hoveredPed.currentBeam && <div className="font-mono text-[10px] text-dark-400 truncate">{hoveredPed.currentBeam}</div>}
                      {hoveredPed.process && <div>工序：<span className="text-white">{hoveredPed.process}</span></div>}
                      {hoveredPed.completion > 0 && <div>完成度：<span className="text-blue-400">{hoveredPed.completion}%</span></div>}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-dark-600">鼠标悬停台座查看详情</p>
                )}
              </div>

              {/* 存梁位信息 */}
              <div className="card">
                <h4 className="text-xs font-medium text-dark-400 mb-2 uppercase tracking-wide">存梁位详情</h4>
                {hoveredStor ? (
                  <div className="space-y-1.5 text-xs text-dark-300">
                    <div className="text-sm font-bold text-white">{hoveredStor.id}</div>
                    <div>状态：<span className={hoveredStor.status === "占用" ? "text-blue-400" : hoveredStor.status === "待运输" ? "text-yellow-400" : "text-dark-500"}>{hoveredStor.status}</span></div>
                    {hoveredStor.beamId && <div className="font-mono text-[10px] text-dark-400">{hoveredStor.beamId}</div>}
                  </div>
                ) : (
                  <p className="text-xs text-dark-600">鼠标悬停存梁位查看</p>
                )}
                <div className="mt-3 flex gap-2 flex-wrap text-[10px]">
                  {[["占用", "#3b82f6"], ["待运输", "#f59e0b"], ["空闲", "#334155"]].map(([s, c]) => (
                    <div key={s} className="flex items-center gap-1">
                      <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: c as string }} />
                      <span className="text-dark-500">{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 摄像头信息 */}
              <div className="card">
                <h4 className="text-xs font-medium text-dark-400 mb-2 uppercase tracking-wide">摄像头监控</h4>
                {selCamera ? (
                  <div className="space-y-2">
                    <div className="text-sm font-bold text-white">{selCamera.name}</div>
                    <div className="bg-dark-900 rounded-lg aspect-video flex flex-col items-center justify-center border border-dark-700">
                      <Camera size={20} className="text-dark-600 mb-1" />
                      <p className="text-[10px] text-dark-600">实时视频流</p>
                      <p className="text-[9px] text-dark-700">RTSP → WebRTC</p>
                    </div>
                    {selCamera.hasAlert && (
                      <div className="bg-red-900/20 border border-red-800/40 rounded px-2 py-1 text-[10px] text-red-400 flex items-center gap-1">
                        <AlertTriangle size={10} /> 检测到安全预警
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {cameraList.map(c => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCamera(c.id)}
                        className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-dark-700 transition-colors text-left"
                      >
                        <span className={clsx("w-1.5 h-1.5 rounded-full", c.hasAlert ? "bg-red-400 animate-pulse" : "bg-emerald-400")} />
                        <span className="text-[11px] text-dark-300 truncate">{c.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 综合看板 */}
        {viewMode === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* 项目产能占用 */}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4">各项目台座占用</h3>
              <div className="space-y-3">
                {projects.map(p => {
                  const usedPed = pedestals.filter(ped => ped.project === p.id).length;
                  return (
                    <div key={p.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-dark-300 truncate">{p.name.slice(0, 8)}</span>
                        <span className="text-dark-400">{usedPed}/{pedestals.length}座</span>
                      </div>
                      <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(usedPed / pedestals.length) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 存梁区饱和度 */}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Activity size={14} className="text-emerald-400" /> 存梁区空间利用
              </h3>
              <div className="text-center mb-3">
                <div className="text-4xl font-bold text-emerald-400 tabular-nums">{kpiData.storageUtilization}%</div>
                <div className="text-xs text-dark-400 mt-1">{occupiedCount}/{storageGrid.length} 位已占用</div>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  { label: "P001 南环高架桥", count: storageGrid.filter(s => s.projectId === "P001").length, color: "bg-blue-500" },
                  { label: "P002 北部快速路", count: storageGrid.filter(s => s.projectId === "P002").length, color: "bg-emerald-500" },
                  { label: "待运输", count: deliveryCount, color: "bg-yellow-500" },
                  { label: "空置", count: storageGrid.filter(s => s.status === "空闲").length, color: "bg-dark-700" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={clsx("w-2.5 h-2.5 rounded-sm", item.color)} />
                    <span className="text-dark-400 flex-1">{item.label}</span>
                    <span className="text-dark-300 tabular-nums">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 实时 KPI */}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Gauge size={14} className="text-blue-400" /> 关键绩效指标
              </h3>
              <div className="space-y-3">
                {[
                  { label: "台座利用率", value: kpiData.pedestalUtilization, target: 80, unit: "%" },
                  { label: "交付准时率", value: kpiData.deliveryOnTimeRate, target: 95, unit: "%" },
                  { label: "质量合格率", value: kpiData.qualityPassRate, target: 98, unit: "%" },
                ].map(item => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-dark-400">{item.label}</span>
                      <div className="flex gap-2">
                        <span className={clsx("font-bold", item.value >= item.target ? "text-emerald-400" : "text-yellow-400")}>
                          {item.value}%
                        </span>
                        <span className="text-dark-600">目标{item.target}%</span>
                      </div>
                    </div>
                    <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                      <div
                        className={clsx("h-full rounded-full", item.value >= item.target ? "bg-emerald-500" : "bg-yellow-500")}
                        style={{ width: `${Math.min(item.value, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 当前生产状态汇总 */}
            <div className="card lg:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-4">梁场全局实时状态</h3>
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                {[
                  { label: "台座在产", icon: "🏭", count: pedestals.filter(p => p.status === "生产中").length, desc: "台", color: "bg-blue-900/30 border-blue-800/50" },
                  { label: "今日完成", icon: "✅", count: kpiData.todayProduced, desc: "片", color: "bg-emerald-900/30 border-emerald-800/50" },
                  { label: "存梁总数", icon: "📦", count: kpiData.totalBeamsInYard, desc: "片", color: "bg-violet-900/30 border-violet-800/50" },
                  { label: "安全预警", icon: "🛡", count: kpiData.todayAlerts, desc: "条", color: "bg-red-900/30 border-red-800/50" },
                  { label: "待运输", icon: "🚛", count: deliveryCount, desc: "片", color: "bg-yellow-900/30 border-yellow-800/50" },
                ].map(item => (
                  <div key={item.label} className={clsx("rounded-xl border p-4 text-center", item.color)}>
                    <div className="text-2xl">{item.icon}</div>
                    <div className="text-2xl font-bold text-white mt-1 tabular-nums">{item.count}</div>
                    <div className="text-xs text-dark-400">{item.label} ({item.desc})</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
