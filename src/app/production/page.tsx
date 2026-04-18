"use client";
import Header from "@/components/layout/Header";
import { pedestals, ganttData, processSteps, projects } from "@/lib/mock-data";
import { useState } from "react";
import clsx from "clsx";
import { Settings, Layers, RefreshCw, Wrench } from "lucide-react";

const TODAY = 0; // Day offset from current
const DAYS = 30;

const projectColors: Record<string, string> = {
  "南环高架桥": "#3b82f6",
  "北部快速路": "#10b981",
  "东部连接线": "#f59e0b",
};

const statusColors: Record<string, string> = {
  "生产中": "bg-blue-900/40 border-blue-700/50 text-blue-400",
  "空闲": "bg-dark-800 border-dark-700 text-dark-500",
  "维护": "bg-orange-900/40 border-orange-700/50 text-orange-400",
  "停用": "bg-dark-900 border-dark-800 text-dark-600",
};

export default function ProductionPage() {
  const [activeTab, setActiveTab] = useState<"gantt" | "pedestal" | "process">("gantt");

  const daysArray = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date("2026-04-18");
    d.setDate(d.getDate() + i);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  });

  return (
    <div className="min-h-screen">
      <Header title="生产计划与调度" subtitle="M2 · OR-Tools 自动排产 · 台座 Job-shop 调度" />
      <div className="p-6 space-y-5">

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "在产台座", value: pedestals.filter(p => p.status === "生产中").length, total: pedestals.length, color: "text-blue-400" },
            { label: "空闲台座", value: pedestals.filter(p => p.status === "空闲").length, total: pedestals.length, color: "text-emerald-400" },
            { label: "维护台座", value: pedestals.filter(p => p.status === "维护").length, total: pedestals.length, color: "text-orange-400" },
            { label: "台座利用率", value: `${Math.round((pedestals.filter(p => p.status === "生产中").length / pedestals.length) * 100)}%`, total: null, color: "text-violet-400" },
          ].map(item => (
            <div key={item.label} className="card">
              <p className="text-xs text-dark-400">{item.label}</p>
              <div className="flex items-end gap-1 mt-1">
                <span className={clsx("text-2xl font-bold tabular-nums", item.color)}>{item.value}</span>
                {item.total && <span className="text-dark-500 text-sm mb-0.5">/ {item.total} 座</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Tab 切换 */}
        <div className="flex gap-2">
          {[
            { key: "gantt", label: "排产甘特图", icon: Layers },
            { key: "pedestal", label: "台座管理", icon: Settings },
            { key: "process", label: "工序模板库", icon: Wrench },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as typeof activeTab)}
              className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all",
                activeTab === key ? "bg-blue-600 text-white" : "bg-dark-800 text-dark-300 hover:bg-dark-700"
              )}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-2 px-3 py-2 rounded-lg text-xs bg-emerald-700/30 text-emerald-400 border border-emerald-700/50 hover:bg-emerald-700/50 transition-colors">
            <RefreshCw size={12} /> 触发自动重排
          </button>
        </div>

        {/* 甘特图 */}
        {activeTab === "gantt" && (
          <div className="card overflow-hidden">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Layers size={14} className="text-blue-400" />
              台座生产计划甘特图（未来30天）
              <span className="ml-auto text-xs text-dark-500">每格 = 1天</span>
            </h3>

            {/* 图例 */}
            <div className="flex gap-4 mb-3 flex-wrap">
              {Object.entries(projectColors).map(([name, color]) => (
                <div key={name} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: color }} />
                  <span className="text-xs text-dark-400">{name}</span>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto">
              <div style={{ minWidth: `${DAYS * 26 + 100}px` }}>
                {/* 日期头 */}
                <div className="flex mb-1">
                  <div className="w-24 flex-shrink-0" />
                  {daysArray.map((d, i) => (
                    <div key={i} style={{ width: 26, flexShrink: 0 }} className={clsx("text-center text-[9px] leading-tight", i === 0 ? "text-blue-400 font-bold" : "text-dark-600")}>
                      {d.split("/")[1] === "1" || i === 0 ? d : <span className={i % 7 === 0 ? "text-dark-500" : ""}>{d.split("/")[1]}</span>}
                    </div>
                  ))}
                </div>

                {/* 台座行 */}
                {pedestals.map(pedestal => {
                  const tasks = ganttData.filter(g => g.pedestalId === pedestal.id);
                  return (
                    <div key={pedestal.id} className="flex items-center mb-1 group">
                      <div className="w-24 flex-shrink-0 pr-2">
                        <div className={clsx("text-[10px] font-mono px-1.5 py-0.5 rounded text-center", {
                          "text-blue-400 bg-blue-900/30": pedestal.status === "生产中",
                          "text-dark-500 bg-dark-800": pedestal.status === "空闲",
                          "text-orange-400 bg-orange-900/30": pedestal.status === "维护",
                        })}>
                          {pedestal.id}
                          <span className="ml-1 text-[8px] opacity-60">{pedestal.zone.slice(0, 1)}区</span>
                        </div>
                      </div>
                      <div className="relative flex-1 h-6 bg-dark-900 rounded" style={{ width: `${DAYS * 26}px` }}>
                        {/* 今日标线 */}
                        <div className="absolute top-0 bottom-0 w-px bg-blue-500/40" style={{ left: 0 }} />
                        {tasks.map((task, ti) => (
                          <div
                            key={ti}
                            title={`${task.project} · ${task.beamType} · ${task.status}`}
                            className="absolute top-0.5 bottom-0.5 rounded flex items-center px-1 overflow-hidden cursor-pointer hover:brightness-125 transition-all"
                            style={{
                              left: task.startDay * 26,
                              width: task.duration * 26 - 2,
                              backgroundColor: `${task.color}40`,
                              borderLeft: `3px solid ${task.color}`,
                            }}
                          >
                            <span className="text-[9px] text-white/80 truncate">{task.beamType}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 台座管理 */}
        {activeTab === "pedestal" && (
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-4">台座资源管理</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-dark-700">
                    {["台座编号", "区域", "状态", "当前梁片", "当前工序", "完成进度", "所属项目", "操作"].map(h => (
                      <th key={h} className="text-left text-dark-400 font-medium pb-2 pr-4 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-800">
                  {pedestals.map(p => (
                    <tr key={p.id} className="hover:bg-dark-800/50 transition-colors">
                      <td className="py-2.5 pr-4 font-mono text-dark-200">{p.id}</td>
                      <td className="py-2.5 pr-4">
                        <span className={p.zone === "北区" ? "badge-blue" : "badge-green"}>{p.zone}</span>
                      </td>
                      <td className="py-2.5 pr-4">
                        <span className={
                          p.status === "生产中" ? "badge-blue" :
                          p.status === "维护" ? "badge-orange" :
                          "badge-gray"
                        }>{p.status}</span>
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-[11px] text-dark-300">{p.currentBeam || "—"}</td>
                      <td className="py-2.5 pr-4 text-dark-300">{p.process || "—"}</td>
                      <td className="py-2.5 pr-4">
                        {p.completion > 0 ? (
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${p.completion}%` }} />
                            </div>
                            <span className="text-dark-400 tabular-nums">{p.completion}%</span>
                          </div>
                        ) : "—"}
                      </td>
                      <td className="py-2.5 pr-4">
                        {p.project ? (
                          <span className="text-xs text-dark-300">{projects.find(pr => pr.id === p.project)?.name.slice(0, 5)}…</span>
                        ) : "—"}
                      </td>
                      <td className="py-2.5">
                        <button className="text-blue-400 hover:text-blue-300 text-xs">分配任务</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 工序模板 */}
        {activeTab === "process" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[
                { name: "先张T梁标准流程", type: "先张法T梁（20~40m跨）", steps: 13, cycle: "约11工作日/批次", color: "blue" },
                { name: "后张箱梁标准流程", type: "后张法箱梁（30~50m跨）", steps: 15, cycle: "约14工作日/批次", color: "violet" },
                { name: "先张π梁标准流程", type: "π梁（20~30m跨）", steps: 13, cycle: "约11工作日/批次", color: "emerald" },
                { name: "简化快速流程", type: "工期紧张情况（需审批）", steps: 10, cycle: "约9工作日/批次", color: "orange" },
              ].map(tmpl => (
                <div key={tmpl.name} className="card">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-white">{tmpl.name}</h4>
                      <p className="text-xs text-dark-400 mt-0.5">{tmpl.type}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-dark-300">{tmpl.steps} 道工序</div>
                      <div className="text-xs text-dark-500">{tmpl.cycle}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-1 flex-wrap">
                    {processSteps.slice(0, tmpl.steps).map((step, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <span className="text-[10px] bg-dark-700 text-dark-300 px-1.5 py-0.5 rounded">{step.name}</span>
                        {i < tmpl.steps - 1 && <span className="text-dark-600 text-[10px]">→</span>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 工序详细表 */}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-3">标准工序库（先张T梁）</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-dark-700">
                      {["序号", "工序名称", "标准工时(h/5片)", "标准人力(人)", "主要设备", "质量控制要点"].map(h => (
                        <th key={h} className="text-left text-dark-400 font-medium pb-2 pr-4 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-800">
                    {processSteps.map(s => (
                      <tr key={s.no} className="hover:bg-dark-800/50 transition-colors">
                        <td className="py-2.5 pr-4 text-dark-500 tabular-nums">{s.no}</td>
                        <td className="py-2.5 pr-4 font-medium text-white">{s.name}</td>
                        <td className="py-2.5 pr-4 tabular-nums text-dark-300">{s.stdHours}</td>
                        <td className="py-2.5 pr-4 tabular-nums text-dark-300">{s.workers}</td>
                        <td className="py-2.5 pr-4 text-dark-400">{s.equipment}</td>
                        <td className="py-2.5 pr-4 text-dark-500">—</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
