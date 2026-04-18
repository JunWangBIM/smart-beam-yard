"use client";
import Header from "@/components/layout/Header";
import { beams, processSteps, bottleneckData, projects, orders } from "@/lib/mock-data";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Activity, AlertTriangle, Clock, CheckCircle2 } from "lucide-react";
import clsx from "clsx";

const statusIcons: Record<string, string> = {
  "养护中": "🟦",
  "浇筑中": "🟧",
  "钢筋绑扎中": "🟨",
  "张拉完成": "🟩",
  "侧模安装中": "⬜",
  "穿束预紧": "🟦",
  "整体张拉": "🟩",
  "底模安装中": "⬜",
  "钢筋加工": "🟨",
  "拆模凿毛": "🟧",
  "放张": "🟩",
  "存梁区": "🔵",
  "待运输": "🟡",
};

const customTip = {
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
};

const processStatusCounts = processSteps.map(ps => ({
  name: ps.name.length > 5 ? ps.name.slice(0, 5) : ps.name,
  fullName: ps.name,
  count: beams.filter(b => b.status.includes(ps.name.split("(")[0].slice(0, 4))).length,
}));

export default function ProgressPage() {
  const [selectedBeam, setSelectedBeam] = useState<string | null>(null);
  const beam = beams.find(b => b.id === selectedBeam);

  const delayedCount = beams.filter(b => b.delayed).length;
  const onTimeCount = beams.filter(b => !b.delayed && b.processStep < b.totalSteps).length;
  const doneCount = beams.filter(b => b.processStep >= b.totalSteps || b.status === "存梁区" || b.status === "待运输").length;

  const bottleneckChartData = bottleneckData.map(b => ({
    name: b.process.length > 5 ? b.process.slice(0, 5) : b.process,
    fullName: b.process,
    ratio: parseFloat((b.waitHours / b.processHours).toFixed(2)),
    status: b.status,
  }));

  return (
    <div className="min-h-screen">
      <Header title="实时进度管理" subtitle="M3 · 梁片级进度追踪 · 计划 vs 实际 · 瓶颈诊断" />
      <div className="p-6 space-y-5">

        {/* 状态卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "在追踪梁片", value: beams.length, color: "bg-blue-600", icon: Activity },
            { label: "正常进行中", value: onTimeCount, color: "bg-emerald-600", icon: CheckCircle2 },
            { label: "延误预警", value: delayedCount, color: "bg-red-600", icon: AlertTriangle },
            { label: "已入存梁区", value: doneCount, color: "bg-violet-600", icon: Clock },
          ].map(item => (
            <div key={item.label} className="card flex items-center gap-3">
              <div className={clsx("w-10 h-10 rounded-lg flex items-center justify-center", item.color)}>
                <item.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-dark-400">{item.label}</p>
                <p className="text-2xl font-bold text-white tabular-nums">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* 瓶颈工序分析 */}
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle size={14} className="text-yellow-400" /> 工序瓶颈分析（等待/处理时长比）
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={bottleneckChartData} layout="vertical" barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} label={{ value: "等待/处理比", position: "insideBottom", fill: "#64748b", fontSize: 10 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={50} />
                <Tooltip
                  contentStyle={customTip}
                  formatter={(v: number) => [v, "等待/处理比"]}
                />
                <Bar dataKey="ratio" radius={[0, 3, 3, 0]}>
                  {bottleneckChartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.status === "瓶颈" ? "#ef4444" : entry.status === "注意" ? "#f59e0b" : "#10b981"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex gap-3 mt-1 flex-wrap">
              {[["瓶颈", "#ef4444"], ["注意", "#f59e0b"], ["正常", "#10b981"]].map(([label, color]) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color as string }} />
                  <span className="text-[10px] text-dark-400">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 泳道图：工序状态分布 */}
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Activity size={14} className="text-blue-400" /> 当前各工序梁片分布
            </h3>
            <div className="space-y-1.5 overflow-y-auto" style={{ maxHeight: 230 }}>
              {processSteps.map(ps => {
                const count = beams.filter(b => b.status.includes(ps.name.slice(0, 4))).length;
                return (
                  <div key={ps.no} className="flex items-center gap-2">
                    <div className="w-20 text-[10px] text-dark-400 text-right flex-shrink-0 truncate">{ps.name}</div>
                    <div className="flex-1 h-4 bg-dark-800 rounded overflow-hidden">
                      {count > 0 && (
                        <div className="h-full bg-blue-600/70 rounded flex items-center px-1.5" style={{ width: `${Math.max(count * 25, 20)}%` }}>
                          <span className="text-[9px] text-white">{count}片</span>
                        </div>
                      )}
                    </div>
                    <div className="w-6 text-[10px] text-dark-500 tabular-nums flex-shrink-0">{count}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 梁片详细列表 */}
        <div className="card">
          <h3 className="text-sm font-semibold text-white mb-4">梁片进度追踪列表</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-dark-700">
                  {["梁片编号", "项目", "台座", "当前工序", "工序进度", "计划完成", "预计完成", "状态"].map(h => (
                    <th key={h} className="text-left text-dark-400 font-medium pb-2 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-800">
                {beams.map(b => {
                  const proj = projects.find(p => p.id === b.projectId);
                  return (
                    <tr
                      key={b.id}
                      onClick={() => setSelectedBeam(selectedBeam === b.id ? null : b.id)}
                      className={clsx(
                        "hover:bg-dark-800/50 cursor-pointer transition-colors",
                        selectedBeam === b.id && "bg-blue-900/10 border-l-2 border-blue-500"
                      )}
                    >
                      <td className="py-2.5 pr-4 font-mono text-[11px] text-dark-200">{b.id}</td>
                      <td className="py-2.5 pr-4">
                        <span className="text-xs text-dark-300 truncate">{proj?.name.slice(0, 5)}…</span>
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-dark-400">{b.pedestalId || "存梁区"}</td>
                      <td className="py-2.5 pr-4">
                        <span className="text-dark-200">{b.status}</span>
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                            <div
                              className={clsx("h-full rounded-full", b.delayed ? "bg-red-500" : "bg-blue-500")}
                              style={{ width: `${Math.round((b.processStep / b.totalSteps) * 100)}%` }}
                            />
                          </div>
                          <span className="text-dark-400 tabular-nums">{b.processStep}/{b.totalSteps}</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 text-dark-400 tabular-nums">{b.plannedDone}</td>
                      <td className="py-2.5 pr-4 text-dark-300 tabular-nums">{b.estimatedDone}</td>
                      <td className="py-2.5">
                        {b.processStep >= b.totalSteps ? (
                          <span className="badge-green">已完成</span>
                        ) : b.delayed ? (
                          <span className="badge-red">延误</span>
                        ) : (
                          <span className="badge-blue">正常</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 选中梁片详情 */}
        {beam && (
          <div className="card border-blue-700/50">
            <h3 className="text-sm font-semibold text-white mb-3">梁片详情：{beam.id}</h3>
            <div className="flex gap-1 flex-wrap">
              {processSteps.map((ps, i) => {
                const done = i < beam.processStep;
                const current = i === beam.processStep - 1;
                return (
                  <div key={i} className="flex items-center gap-1">
                    <div className={clsx(
                      "px-2 py-1 rounded text-[10px] font-medium",
                      done && !current ? "bg-emerald-900/40 text-emerald-400 border border-emerald-800" :
                      current ? "bg-blue-900/50 text-blue-300 border border-blue-600 ring-1 ring-blue-500/30" :
                      "bg-dark-800 text-dark-500 border border-dark-700"
                    )}>
                      {ps.no}. {ps.name}
                    </div>
                    {i < processSteps.length - 1 && (
                      <span className={clsx("text-xs", done ? "text-emerald-700" : "text-dark-700")}>→</span>
                    )}
                  </div>
                );
              })}
            </div>
            {beam.delayed && (
              <div className="mt-3 bg-red-900/20 border border-red-800/50 rounded-lg px-3 py-2 text-xs text-red-400">
                ⚠ 当前梁片存在工序延误，预计完成时间晚于计划。请及时安排资源加强。
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
