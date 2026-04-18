"use client";
import Header from "@/components/layout/Header";
import { beams, projects, orders } from "@/lib/mock-data";
import { useState } from "react";
import { Layers, QrCode, Truck, MapPin, Archive } from "lucide-react";
import clsx from "clsx";

const lifecycleStages = [
  { key: "设计", label: "设计阶段", icon: "📐", color: "text-blue-400", bg: "bg-blue-900/30 border-blue-800/50" },
  { key: "生产", label: "生产阶段", icon: "🏭", color: "text-violet-400", bg: "bg-violet-900/30 border-violet-800/50" },
  { key: "存梁", label: "存梁阶段", icon: "🏗", color: "text-emerald-400", bg: "bg-emerald-900/30 border-emerald-800/50" },
  { key: "运输", label: "运输阶段", icon: "🚛", color: "text-yellow-400", bg: "bg-yellow-900/30 border-yellow-800/50" },
  { key: "架设", label: "架设阶段", icon: "🌉", color: "text-orange-400", bg: "bg-orange-900/30 border-orange-800/50" },
];

const mockLifecycleEvents = [
  { beamId: "NHB-T35-K3+100-0001", stage: "存梁", events: [
    { type: "设计确认", date: "2026-01-10", operator: "设计院", note: "梁型规格确认，T35标准截面" },
    { type: "底模安装", date: "2026-03-05", operator: "模板班组", note: "PS01台座，标高校核±1mm" },
    { type: "浇筑完成", date: "2026-03-08", operator: "混凝土班", note: "C50混凝土，试块留置完成" },
    { type: "张拉完成", date: "2026-03-07", operator: "张拉工", note: "伸长量偏差 +1.8%，合格" },
    { type: "放张", date: "2026-03-15", operator: "质检员", note: "强度53.2MPa，满足放张要求" },
    { type: "入存梁区", date: "2026-03-20", operator: "龙门吊", note: "存入 S02-06 位置" },
  ]},
  { beamId: "NHB-T35-K3+140-0003", stage: "待运输", events: [
    { type: "设计确认", date: "2026-01-10", operator: "设计院", note: "梁型规格确认" },
    { type: "浇筑完成", date: "2026-03-12", operator: "混凝土班", note: "C50混凝土浇筑" },
    { type: "张拉完成", date: "2026-03-11", operator: "张拉工", note: "张拉合格" },
    { type: "入存梁区", date: "2026-03-25", operator: "龙门吊", note: "存入 S01-03 位置" },
    { type: "待运输通知", date: "2026-04-15", operator: "调度员", note: "第一批次交付，待安排运输" },
  ]},
];

const lifecycleStatsCounts = {
  设计: 5,
  生产: beams.filter(b => b.processStep > 0 && b.processStep < 13).length,
  存梁: beams.filter(b => b.status === "存梁区").length + 35,
  运输: 8,
  架设: 64,
};

export default function LifecyclePage() {
  const [selectedBeam, setSelectedBeam] = useState("NHB-T35-K3+100-0001");
  const lifecycleData = mockLifecycleEvents.find(e => e.beamId === selectedBeam);

  return (
    <div className="min-h-screen">
      <Header title="梁片全生命周期管理" subtitle="M6 · 唯一标识 · 设计→生产→存梁→运输→架设 全程追踪" />
      <div className="p-6 space-y-5">

        {/* 生命周期阶段总览 */}
        <div className="grid grid-cols-5 gap-3">
          {lifecycleStages.map((stage, i) => (
            <div key={stage.key} className={clsx("rounded-xl border p-4 text-center relative", stage.bg)}>
              <div className="text-2xl mb-1">{stage.icon}</div>
              <div className={clsx("text-sm font-semibold", stage.color)}>{stage.label}</div>
              <div className="text-2xl font-bold text-white mt-1 tabular-nums">{lifecycleStatsCounts[stage.key as keyof typeof lifecycleStatsCounts]}</div>
              <div className="text-xs text-dark-500">片</div>
              {i < lifecycleStages.length - 1 && (
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-dark-600 text-lg z-10">→</div>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 梁片列表 */}
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Archive size={14} className="text-blue-400" /> 梁片档案列表
            </h3>
            <div className="space-y-1.5 overflow-y-auto" style={{ maxHeight: 400 }}>
              {beams.map(b => {
                const proj = projects.find(p => p.id === b.projectId);
                return (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBeam(b.id)}
                    className={clsx(
                      "w-full text-left rounded-lg px-3 py-2 border transition-all",
                      selectedBeam === b.id ? "bg-blue-900/20 border-blue-700/50" : "bg-dark-800/60 border-dark-700 hover:border-dark-600"
                    )}
                  >
                    <div className="text-[11px] font-mono text-dark-200 truncate">{b.id}</div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-[10px] text-dark-500">{proj?.name.slice(0, 5)}…</span>
                      <span className={clsx("text-[9px] px-1.5 py-0.5 rounded",
                        b.status === "存梁区" || b.status === "待运输" ? "bg-emerald-900/40 text-emerald-400" :
                        b.processStep >= b.totalSteps ? "bg-emerald-900/40 text-emerald-400" :
                        b.delayed ? "bg-red-900/40 text-red-400" :
                        "bg-blue-900/40 text-blue-400"
                      )}>{b.status}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 选中梁片档案 */}
          <div className="lg:col-span-2 space-y-4">
            {/* 基本信息 */}
            <div className="card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <QrCode size={16} className="text-blue-400" />
                    <h3 className="text-sm font-semibold text-white font-mono">{selectedBeam}</h3>
                  </div>
                  <p className="text-xs text-dark-400 mt-0.5">梁片数字档案 · 点击梁片 ID 扫码查看</p>
                </div>
                <button className="text-xs text-blue-400 hover:text-blue-300 px-3 py-1.5 rounded-lg bg-blue-900/20 border border-blue-800/40">
                  导出档案 PDF
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {[
                  { label: "梁型", value: "T梁 35m" },
                  { label: "梁高", value: "2.0m" },
                  { label: "梁宽", value: "2.4m" },
                  { label: "重量", value: "78t" },
                  { label: "所属项目", value: "南环高架桥" },
                  { label: "桥位编号", value: "K3+100" },
                  { label: "台座编号", value: "PS01" },
                  { label: "混凝土批次", value: "2026030501" },
                  { label: "钢绞线批次", value: "GJX-2026-003" },
                ].map(item => (
                  <div key={item.label} className="bg-dark-800/60 rounded-lg px-2.5 py-2">
                    <p className="text-dark-500">{item.label}</p>
                    <p className="text-white font-medium mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 时间线 */}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Layers size={14} className="text-blue-400" /> 生命周期时间线
              </h3>
              {lifecycleData ? (
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-dark-700" />
                  <div className="space-y-3">
                    {lifecycleData.events.map((evt, i) => (
                      <div key={i} className="flex gap-3 relative">
                        <div className="w-8 h-8 rounded-full bg-blue-900/50 border border-blue-700 flex items-center justify-center flex-shrink-0 z-10 relative">
                          <span className="text-[10px] text-blue-400 font-bold">{i + 1}</span>
                        </div>
                        <div className="flex-1 bg-dark-800/60 rounded-lg px-3 py-2 border border-dark-700">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-white">{evt.type}</span>
                            <span className="text-[10px] text-dark-500 tabular-nums">{evt.date}</span>
                          </div>
                          <div className="text-[11px] text-dark-400 mt-0.5">{evt.note}</div>
                          <div className="text-[10px] text-dark-600 mt-0.5">操作：{evt.operator}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {[...Array(beams.find(b => b.id === selectedBeam)?.processStep || 3)].map((_, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-900/50 border border-emerald-700 flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px] text-emerald-400 font-bold">{i + 1}</span>
                      </div>
                      <div className="flex-1 bg-dark-800/60 rounded-lg px-3 py-2 border border-dark-700">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-white">工序记录 {i + 1}</span>
                          <span className="text-[10px] text-dark-500">2026-04-{10 + i}</span>
                        </div>
                        <div className="text-[11px] text-dark-500 mt-0.5">工序执行记录，操作人签到完成</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 存梁位置 */}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <MapPin size={14} className="text-emerald-400" /> 存梁区位置信息
              </h3>
              <div className="flex items-center gap-4">
                <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg px-4 py-3 text-center">
                  <div className="text-xs text-dark-400">区域</div>
                  <div className="text-lg font-bold text-emerald-400">S02</div>
                  <div className="text-xs text-dark-500">第2排</div>
                </div>
                <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-lg px-4 py-3 text-center">
                  <div className="text-xs text-dark-400">位置</div>
                  <div className="text-lg font-bold text-emerald-400">06</div>
                  <div className="text-xs text-dark-500">第6列</div>
                </div>
                <div className="flex-1">
                  <div className="text-xs text-dark-400 space-y-1">
                    <div>入库时间：2026-03-20</div>
                    <div>存梁天数：<span className="text-white">29天</span></div>
                    <div>计划出场：<span className="text-yellow-400">2026-04-30（第1批）</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
