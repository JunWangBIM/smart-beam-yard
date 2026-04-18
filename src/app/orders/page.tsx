"use client";
import Header from "@/components/layout/Header";
import { projects, orders } from "@/lib/mock-data";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Package, TrendingUp, AlertCircle, CheckCircle2, Clock, ChevronDown, ChevronRight } from "lucide-react";
import clsx from "clsx";

const statusColor: Record<string, string> = {
  "生产中": "badge-blue",
  "排产中": "badge-purple",
  "待排产": "badge-gray",
  "已完成": "badge-green",
};
const priorityColor: Record<string, string> = {
  "紧急": "badge-red",
  "正常": "badge-blue",
  "可延期": "badge-gray",
};
const batchStatusColor: Record<string, string> = {
  "已交付": "badge-green",
  "生产中": "badge-blue",
  "排产中": "badge-purple",
  "待生产": "badge-gray",
  "延误": "badge-red",
};

const customTip = {
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
};

export default function OrdersPage() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const projectOrders = (pid: string) => orders.filter(o => o.projectId === pid);

  const chartData = projects.map(p => ({
    name: p.name.replace("工程", "").slice(0, 5),
    total: p.totalBeams,
    done: p.completedBeams,
    remaining: p.totalBeams - p.completedBeams,
  }));

  const totalStats = {
    totalBeams: orders.reduce((s, o) => s + o.quantity, 0),
    completedBeams: orders.reduce((s, o) => s + o.completedQty, 0),
    inProgress: orders.filter(o => o.status === "生产中").length,
    urgent: orders.filter(o => o.priority === "紧急").length,
  };

  return (
    <div className="min-h-screen">
      <Header title="订单管理" subtitle="M1 · 多项目订单录入与交付计划管理" />
      <div className="p-6 space-y-6">

        {/* 汇总卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "订单总片数", value: totalStats.totalBeams, icon: Package, color: "bg-blue-600" },
            { label: "已完成片数", value: totalStats.completedBeams, icon: CheckCircle2, color: "bg-emerald-600" },
            { label: "在产订单数", value: totalStats.inProgress, icon: TrendingUp, color: "bg-violet-600" },
            { label: "紧急订单数", value: totalStats.urgent, icon: AlertCircle, color: "bg-red-600" },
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 项目产量图 */}
          <div className="card lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">各项目产量完成情况</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData} layout="vertical" barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={60} />
                <Tooltip contentStyle={customTip} />
                <Bar dataKey="done" name="已完成" fill="#10b981" radius={[0, 3, 3, 0]} stackId="a" />
                <Bar dataKey="remaining" name="待生产" fill="#1e40af" radius={[0, 3, 3, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 项目列表 */}
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-3">项目状态</h3>
            <div className="space-y-2">
              {projects.map(p => {
                const active = activeProject === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActiveProject(active ? null : p.id)}
                    className={clsx(
                      "w-full text-left rounded-lg px-3 py-2.5 border transition-all",
                      active ? "bg-blue-900/20 border-blue-700/50" : "bg-dark-800/60 border-dark-700 hover:border-dark-600"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-white truncate mr-2">{p.name}</span>
                      <span className={clsx(
                        p.status === "生产中" ? "badge-blue" :
                        p.status === "已签约" ? "badge-green" :
                        p.status === "洽谈中" ? "badge-gray" : "badge-orange"
                      )}>{p.status}</span>
                    </div>
                    <div className="text-[10px] text-dark-500 mt-1">
                      业主：{p.owner.slice(0, 8)}…
                    </div>
                    <div className="mt-1.5 h-1 bg-dark-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${Math.round((p.completedBeams / p.totalBeams) * 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-dark-500 mt-0.5">
                      <span>{p.completedBeams}/{p.totalBeams}片</span>
                      <span>{Math.round((p.completedBeams / p.totalBeams) * 100)}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 订单详情表 */}
        <div className="card">
          <h3 className="text-sm font-semibold text-white mb-4">订单详情 {activeProject && `— ${projects.find(p => p.id === activeProject)?.name}`}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-dark-700">
                  {["订单编号", "梁型", "跨径(m)", "尺寸(m)", "重量(t)", "总数量", "已完成", "优先级", "交付期限", "状态", "详情"].map(h => (
                    <th key={h} className="text-left text-dark-400 font-medium pb-2 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-800">
                {(activeProject ? orders.filter(o => o.projectId === activeProject) : orders).map(o => (
                  <>
                    <tr key={o.id} className="hover:bg-dark-800/50 transition-colors">
                      <td className="py-2.5 pr-4 font-mono text-dark-300">{o.id}</td>
                      <td className="py-2.5 pr-4 font-medium text-white">{o.beamType}</td>
                      <td className="py-2.5 pr-4 tabular-nums">{o.span}</td>
                      <td className="py-2.5 pr-4 text-dark-400">{o.height}×{o.width}</td>
                      <td className="py-2.5 pr-4 tabular-nums">{o.weight}</td>
                      <td className="py-2.5 pr-4 font-semibold text-white tabular-nums">{o.quantity}</td>
                      <td className="py-2.5 pr-4">
                        <span className="text-emerald-400 font-semibold tabular-nums">{o.completedQty}</span>
                        <span className="text-dark-500"> / {o.quantity}</span>
                      </td>
                      <td className="py-2.5 pr-4"><span className={priorityColor[o.priority]}>{o.priority}</span></td>
                      <td className="py-2.5 pr-4 text-dark-300 tabular-nums">{o.deadline}</td>
                      <td className="py-2.5 pr-4"><span className={statusColor[o.status]}>{o.status}</span></td>
                      <td className="py-2.5">
                        <button
                          onClick={() => setExpandedOrder(expandedOrder === o.id ? null : o.id)}
                          className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
                        >
                          批次 {expandedOrder === o.id ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                        </button>
                      </td>
                    </tr>
                    {expandedOrder === o.id && (
                      <tr key={`${o.id}-expand`}>
                        <td colSpan={11} className="pb-3 pt-1">
                          <div className="bg-dark-900 rounded-lg p-3 mx-2 border border-dark-700">
                            <p className="text-[10px] text-dark-400 font-medium mb-2 uppercase tracking-wide">批次交付计划</p>
                            <div className="flex gap-3 flex-wrap">
                              {o.batches.map(b => (
                                <div key={b.no} className="bg-dark-800 rounded-lg px-3 py-2 flex-shrink-0 min-w-[160px]">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-medium text-white">第 {b.no} 批</span>
                                    <span className={batchStatusColor[b.status]}>{b.status}</span>
                                  </div>
                                  <div className="text-[11px] text-dark-400 space-y-0.5">
                                    <div>数量：<span className="text-white">{b.qty} 片</span></div>
                                    <div>计划交付：<span className="text-dark-200">{b.plannedDate}</span></div>
                                    {b.actualDate && <div className="text-emerald-400">实际交付：{b.actualDate}</div>}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
