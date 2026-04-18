"use client";
import Header from "@/components/layout/Header";
import { safetyAlerts, safetyStats, hazardItems } from "@/lib/mock-data";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ShieldAlert, AlertTriangle, Camera, ClipboardList, Video } from "lucide-react";
import clsx from "clsx";

const customTip = {
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
};

const severityBadge: Record<string, string> = {
  "紧急": "badge-red",
  "高": "badge-orange",
  "中": "badge-yellow",
  "低": "badge-gray",
};

const alertTypeIcon: Record<string, string> = {
  "未戴安全帽": "🪖",
  "未授权进入": "🚫",
  "危险行为": "⚠️",
  "人员跌倒": "🆘",
  "未戴安全背心": "🦺",
};

export default function SafetyPage() {
  const [tab, setTab] = useState<"alerts" | "hazards" | "stats" | "cameras">("alerts");

  const pendingAlerts = safetyAlerts.filter(a => a.status === "待处理");
  const todayAlerts = safetyAlerts.filter(a => a.time.startsWith("2026-04-18"));

  return (
    <div className="min-h-screen">
      <Header title="安全管理系统" subtitle="M5 · AI 视频行为识别 · 危险区域预警 · 安全事件管理" />
      <div className="p-6 space-y-5">

        {/* KPI */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "今日安全预警", value: todayAlerts.length, sub: `待处理 ${pendingAlerts.length}`, color: "bg-red-600", icon: ShieldAlert },
            { label: "本月安全事件", value: safetyAlerts.length, sub: "较上月 -2", color: "bg-orange-600", icon: AlertTriangle },
            { label: "在线摄像头", value: "6/6", sub: "全部在线", color: "bg-emerald-600", icon: Camera },
            { label: "待整改隐患", value: hazardItems.filter(h => h.status !== "已整改").length, sub: "高级别 2", color: "bg-yellow-600", icon: ClipboardList },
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
            { key: "alerts", label: "安全预警" },
            { key: "hazards", label: "隐患台账" },
            { key: "cameras", label: "AI监控区域" },
            { key: "stats", label: "安全统计" },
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

        {/* 安全预警 */}
        {tab === "alerts" && (
          <div className="space-y-3">
            {pendingAlerts.length > 0 && (
              <div className="bg-red-900/20 border border-red-800/50 rounded-lg px-4 py-3">
                <p className="text-sm text-red-400 font-medium flex items-center gap-2">
                  <ShieldAlert size={14} /> {pendingAlerts.length} 条预警待处理！请及时响应。
                </p>
              </div>
            )}
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4">安全预警记录</h3>
              <div className="space-y-2.5">
                {safetyAlerts.map(alert => (
                  <div key={alert.id} className={clsx(
                    "rounded-lg border px-4 py-3 flex items-start gap-3",
                    alert.status === "待处理" ? "bg-red-900/10 border-red-800/40" : "bg-dark-800/50 border-dark-700"
                  )}>
                    <span className="text-2xl flex-shrink-0">{alertTypeIcon[alert.type] || "⚠️"}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-white">{alert.type}</span>
                        <span className={severityBadge[alert.severity]}>{alert.severity}</span>
                        <span className={alert.status === "待处理" ? "badge-red" : "badge-green"}>{alert.status}</span>
                      </div>
                      <div className="text-xs text-dark-400 mt-1 space-y-0.5">
                        <div>摄像头：{alert.camera} · 位置：{alert.location}</div>
                        <div>时间：{alert.time}</div>
                        {alert.operator && <div className="text-dark-500">处理人：{alert.operator}</div>}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <button className="text-xs text-blue-400 hover:text-blue-300 px-2 py-1 rounded bg-blue-900/20">查看视频</button>
                      {alert.status === "待处理" && (
                        <button className="text-xs text-emerald-400 hover:text-emerald-300 px-2 py-1 rounded bg-emerald-900/20">标记处理</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 隐患台账 */}
        {tab === "hazards" && (
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-4">安全隐患台账</h3>
            <div className="space-y-3">
              {hazardItems.map(h => (
                <div key={h.id} className={clsx(
                  "rounded-lg border px-4 py-3",
                  h.level === "高" && h.status !== "已整改" ? "bg-red-900/10 border-red-800/40" :
                  h.level === "中" ? "bg-yellow-900/10 border-yellow-800/40" :
                  "bg-dark-800/60 border-dark-700"
                )}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-white">{h.type}</span>
                        <span className={h.level === "高" ? "badge-red" : h.level === "中" ? "badge-yellow" : "badge-gray"}>{h.level}级</span>
                        <span className={
                          h.status === "已整改" ? "badge-green" :
                          h.status === "整改中" ? "badge-blue" : "badge-orange"
                        }>{h.status}</span>
                      </div>
                      <p className="text-xs text-dark-300 mt-1">{h.description}</p>
                      <div className="text-xs text-dark-500 mt-1 flex gap-4 flex-wrap">
                        <span>责任人：{h.responsible}</span>
                        <span>整改期限：{h.deadline}</span>
                      </div>
                    </div>
                    <button className="text-xs text-blue-400 hover:text-blue-300">整改记录</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI监控区域 */}
        {tab === "cameras" && (
          <div className="space-y-4">
            <div className="card">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Video size={14} className="text-blue-400" /> AI 视频监控覆盖区域
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {[
                  { zone: "张拉作业禁区", cameras: 2, detection: "未授权进入、危险行为", level: "高风险" },
                  { zone: "龙门吊运行区", cameras: 2, detection: "人员入侵、安全帽、背心", level: "高风险" },
                  { zone: "钢筋绑扎区", cameras: 1, detection: "安全帽佩戴检测", level: "中风险" },
                  { zone: "混凝土浇筑区", cameras: 1, detection: "安全帽、操作规范", level: "中风险" },
                  { zone: "高压配电区", cameras: 1, detection: "未授权进入", level: "高风险" },
                  { zone: "场区入口", cameras: 1, detection: "人员识别、安全帽", level: "常规" },
                ].map(zone => (
                  <div key={zone.zone} className="bg-dark-800/60 rounded-lg border border-dark-700 px-4 py-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-white">{zone.zone}</span>
                      <span className={
                        zone.level === "高风险" ? "badge-red" :
                        zone.level === "中风险" ? "badge-yellow" : "badge-gray"
                      }>{zone.level}</span>
                    </div>
                    <div className="text-xs text-dark-400 space-y-1">
                      <div>摄像头数量：{zone.cameras} 路</div>
                      <div>检测能力：{zone.detection}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-dark-900 rounded-lg border border-dark-700 p-4">
                <p className="text-xs text-dark-400 font-medium mb-2 uppercase tracking-wide">AI分析技术配置</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-dark-300">
                  <div><span className="text-dark-500">基础模型：</span>YOLOv8-Pose</div>
                  <div><span className="text-dark-500">推理帧率：</span>≥5 fps/路</div>
                  <div><span className="text-dark-500">报警延迟：</span>≤3秒</div>
                  <div><span className="text-dark-500">部署方式：</span>本地GPU服务器</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 统计 */}
        {tab === "stats" && (
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-4">月度安全事件统计</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={safetyStats} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={customTip} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="helmet" name="未戴安全帽" fill="#ef4444" radius={[3, 3, 0, 0]} />
                <Bar dataKey="intrusion" name="未授权进入" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                <Bar dataKey="danger" name="危险行为" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="fall" name="人员跌倒" fill="#3b82f6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
