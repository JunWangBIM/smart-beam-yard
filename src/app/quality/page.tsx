"use client";
import Header from "@/components/layout/Header";
import { tensioningRecords, concreteTests, defects, qualityStats, defectTypes } from "@/lib/mock-data";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { ShieldCheck, AlertTriangle, CheckCircle2, FlaskConical } from "lucide-react";
import clsx from "clsx";

const COLORS = ["#ef4444", "#f59e0b", "#8b5cf6", "#10b981", "#3b82f6"];

const customTip = {
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
};

export default function QualityPage() {
  const [tab, setTab] = useState<"tensioning" | "concrete" | "defects" | "stats">("tensioning");

  const passRate = Math.round((concreteTests.filter(t => t.passed).length / concreteTests.filter(t => t.passed !== null).length) * 100);

  return (
    <div className="min-h-screen">
      <Header title="质量管理系统" subtitle="M4 · 张拉记录 · 混凝土强度 · 缺陷检测 · 质量报告" />
      <div className="p-6 space-y-5">

        {/* KPI */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "张拉记录", value: tensioningRecords.length, sub: `待复核 ${tensioningRecords.filter(t => t.result === "待复核").length}`, color: "bg-blue-600", icon: ShieldCheck },
            { label: "混凝土试块", value: concreteTests.length, sub: `待试压 ${concreteTests.filter(t => t.age28 === null).length}`, color: "bg-violet-600", icon: FlaskConical },
            { label: "缺陷记录", value: defects.length, sub: `待处理 ${defects.filter(d => d.status !== "已处理" && d.status !== "已修补").length}`, color: "bg-orange-600", icon: AlertTriangle },
            { label: "整体合格率", value: `${passRate}%`, sub: "本月检验合格", color: "bg-emerald-600", icon: CheckCircle2 },
          ].map(item => (
            <div key={item.label} className="card flex items-center gap-3">
              <div className={clsx("w-10 h-10 rounded-lg flex items-center justify-center", item.color)}>
                <item.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs text-dark-400">{item.label}</p>
                <p className="text-2xl font-bold text-white tabular-nums">{item.value}</p>
                <p className="text-xs text-dark-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tab */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: "tensioning", label: "张拉记录" },
            { key: "concrete", label: "混凝土强度" },
            { key: "defects", label: "缺陷记录" },
            { key: "stats", label: "质量统计" },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as typeof tab)}
              className={clsx(
                "px-4 py-2 rounded-lg text-sm transition-all",
                tab === t.key ? "bg-blue-600 text-white" : "bg-dark-800 text-dark-300 hover:bg-dark-700"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 张拉记录 */}
        {tab === "tensioning" && (
          <div className="space-y-4">
            {tensioningRecords.map(tr => (
              <div key={tr.id} className="card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{tr.beamId}</span>
                      <span className={tr.result === "合格" ? "badge-green" : tr.result === "待复核" ? "badge-yellow" : "badge-red"}>{tr.result}</span>
                    </div>
                    <p className="text-xs text-dark-400 mt-0.5">
                      台座：{tr.pedestalId} · 操作人：{tr.operator} · 日期：{tr.date}
                    </p>
                  </div>
                  <button className="text-xs text-blue-400 hover:text-blue-300">生成报告</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-dark-700">
                        {["束号", "张拉力(kN)", "油压(MPa)", "实测伸长量(mm)", "设计伸长量(mm)", "偏差率(%)", "判定"].map(h => (
                          <th key={h} className="text-left text-dark-400 font-medium pb-1.5 pr-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tr.strandData.map(s => (
                        <tr key={s.no} className="border-b border-dark-800">
                          <td className="py-1.5 pr-4 text-dark-300 tabular-nums">{s.no}</td>
                          <td className="py-1.5 pr-4 text-white tabular-nums">{s.force}</td>
                          <td className="py-1.5 pr-4 text-dark-300 tabular-nums">{s.pressure}</td>
                          <td className="py-1.5 pr-4 text-dark-300 tabular-nums">{s.actualElong}</td>
                          <td className="py-1.5 pr-4 text-dark-400 tabular-nums">{s.designElong}</td>
                          <td className={clsx("py-1.5 pr-4 font-medium tabular-nums", Math.abs(s.deviation) > 6 ? "text-red-400" : Math.abs(s.deviation) > 3 ? "text-yellow-400" : "text-emerald-400")}>
                            {s.deviation > 0 ? "+" : ""}{s.deviation}%
                          </td>
                          <td className="py-1.5">
                            {Math.abs(s.deviation) > 6 ? <span className="badge-red">异常</span> : <span className="badge-green">合格</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 混凝土强度 */}
        {tab === "concrete" && (
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-4">混凝土强度管理</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-dark-700">
                    {["梁片编号", "浇筑日期", "设计强度(MPa)", "放张强度(MPa)", "28天强度", "56天强度", "是否达标", "状态"].map(h => (
                      <th key={h} className="text-left text-dark-400 font-medium pb-2 pr-4 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-800">
                  {concreteTests.map(ct => (
                    <tr key={ct.id} className="hover:bg-dark-800/50 transition-colors">
                      <td className="py-2.5 pr-4 font-mono text-[11px] text-dark-200">{ct.beamId}</td>
                      <td className="py-2.5 pr-4 text-dark-300 tabular-nums">{ct.batchDate}</td>
                      <td className="py-2.5 pr-4 tabular-nums text-dark-300">{ct.designStrength}</td>
                      <td className="py-2.5 pr-4 tabular-nums text-dark-300">{ct.releaseStrength}</td>
                      <td className={clsx("py-2.5 pr-4 font-semibold tabular-nums",
                        ct.age28 === null ? "text-dark-500" :
                        ct.age28 >= ct.designStrength ? "text-emerald-400" : "text-red-400"
                      )}>
                        {ct.age28 !== null ? ct.age28 : "待试压"}
                      </td>
                      <td className={clsx("py-2.5 pr-4 tabular-nums",
                        ct.age56 === null ? "text-dark-500" : "text-emerald-400"
                      )}>
                        {ct.age56 !== null ? ct.age56 : "—"}
                      </td>
                      <td className="py-2.5 pr-4">
                        {ct.passed === null ? <span className="badge-gray">待检</span> :
                         ct.passed ? <span className="badge-green">达标</span> : <span className="badge-red">不达标</span>}
                      </td>
                      <td className="py-2.5">
                        <button className="text-xs text-blue-400 hover:text-blue-300">查看</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 缺陷记录 */}
        {tab === "defects" && (
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">缺陷记录与处理</h3>
              <span className="text-xs text-dark-400">支持 AI 图像检测 + 人工录入</span>
            </div>
            <div className="space-y-3">
              {defects.map(d => (
                <div key={d.id} className={clsx(
                  "rounded-lg border px-4 py-3",
                  d.severity === "轻微" ? "bg-dark-800/60 border-dark-700" :
                  d.severity === "一般" ? "bg-yellow-900/10 border-yellow-800/40" :
                  "bg-orange-900/10 border-orange-800/40"
                )}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-white">{d.type}</span>
                        <span className={
                          d.severity === "轻微" ? "badge-gray" :
                          d.severity === "一般" ? "badge-yellow" :
                          "badge-orange"
                        }>{d.severity}</span>
                        <span className={d.detectedBy === "AI检测" ? "badge-purple" : "badge-blue"}>{d.detectedBy}</span>
                      </div>
                      <p className="text-xs text-dark-400 mt-1">梁片：{d.beamId}</p>
                      <p className="text-xs text-dark-400">位置：{d.location}</p>
                      {d.area && <p className="text-xs text-dark-400">面积：{d.area} cm²</p>}
                      <p className="text-xs text-dark-500 mt-1">发现日期：{d.date}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={
                        d.status === "已处理" || d.status === "已修补" ? "badge-green" :
                        d.status === "修补中" ? "badge-blue" :
                        d.status === "评估中" ? "badge-yellow" : "badge-gray"
                      }>{d.status}</span>
                      <button className="text-xs text-blue-400 hover:text-blue-300">处理记录</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 质量统计 */}
        {tab === "stats" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4">月度质量验收统计</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={qualityStats} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={customTip} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="qualified" name="合格" fill="#10b981" radius={[3, 3, 0, 0]} stackId="a" />
                  <Bar dataKey="rework" name="返工" fill="#f59e0b" radius={[0, 0, 0, 0]} stackId="a" />
                  <Bar dataKey="unqualified" name="不合格" fill="#ef4444" radius={[3, 3, 0, 0]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4">缺陷类型分布</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={defectTypes} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={80} label={({ type, pct }) => `${type} ${pct}%`} labelLine={false}>
                    {defectTypes.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={customTip} formatter={(v: number, n: string) => [v + "次", n]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
