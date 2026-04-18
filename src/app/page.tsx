"use client";
import Header from "@/components/layout/Header";
import { kpiData, projects, productionStats, dailyProgress, bottleneckData, pedestals, safetyAlerts } from "@/lib/mock-data";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";
import { TrendingUp, AlertTriangle, CheckCircle2, Package, Activity, ShieldAlert, Gauge, Clock } from "lucide-react";
import clsx from "clsx";

function KpiCard({ label, value, unit, sub, color, icon: Icon, trend }: {
  label: string; value: number | string; unit?: string; sub?: string;
  color: string; icon: React.ElementType; trend?: string;
}) {
  return (
    <div className="card flex items-start gap-3">
      <div className={clsx("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", color)}>
        <Icon size={18} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-dark-400 truncate">{label}</p>
        <div className="flex items-end gap-1 mt-0.5">
          <span className="text-2xl font-bold text-white tabular-nums">{value}</span>
          {unit && <span className="text-xs text-dark-400 mb-1">{unit}</span>}
        </div>
        {sub && <p className="text-xs text-dark-500 mt-0.5">{sub}</p>}
        {trend && <p className="text-xs text-emerald-400 mt-0.5">{trend}</p>}
      </div>
    </div>
  );
}

function ProjectStatusBar({ project }: { project: typeof projects[0] }) {
  const pct = Math.round((project.completedBeams / project.totalBeams) * 100);
  const statusColor: Record<string, string> = {
    "生产中": "badge-blue",
    "已签约": "badge-green",
    "洽谈中": "badge-gray",
    "已完成": "badge-green",
    "暂停": "badge-orange",
  };
  return (
    <div className="bg-dark-800/60 rounded-lg px-4 py-3 border border-dark-700">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-white truncate">{project.name}</span>
            <span className={statusColor[project.status]}>{project.status}</span>
          </div>
          <p className="text-xs text-dark-400 mt-0.5">合同编号：{project.contractNo}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-sm font-bold text-white tabular-nums">{project.completedBeams}<span className="text-dark-500 font-normal">/{project.totalBeams}</span></div>
          <div className="text-xs text-dark-400">片</div>
        </div>
      </div>
      <div className="mt-2">
        <div className="flex justify-between text-[10px] text-dark-500 mb-1">
          <span>生产进度</span><span>{pct}%</span>
        </div>
        <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
          <div
            className={clsx("h-full rounded-full transition-all", project.status === "生产中" ? "bg-blue-500" : project.status === "已签约" ? "bg-emerald-500" : "bg-dark-500")}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

const customTooltipStyle = {
  backgroundColor: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
};

export default function DashboardPage() {
  const pedestalsByStatus = {
    "生产中": pedestals.filter(p => p.status === "生产中").length,
    "空闲": pedestals.filter(p => p.status === "空闲").length,
    "维护": pedestals.filter(p => p.status === "维护").length,
  };

  const recentAlerts = safetyAlerts.filter(a => a.status === "待处理");

  return (
    <div className="min-h-screen">
      <Header title="总览仪表盘" subtitle="智慧梁场实时运营数据" />

      <div className="p-6 space-y-6">
        {/* KPI 卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard label="今日完成梁片" value={kpiData.todayProduced} unit={`/${kpiData.todayTarget}片`} sub="完成率 100%" color="bg-blue-600" icon={Package} trend="▲ 与昨日持平" />
          <KpiCard label="台座利用率" value={kpiData.pedestalUtilization} unit="%" sub={`生产中 ${pedestalsByStatus["生产中"]} / 空闲 ${pedestalsByStatus["空闲"]}`} color="bg-violet-600" icon={Gauge} />
          <KpiCard label="质量合格率" value={kpiData.qualityPassRate} unit="%" sub="本月 28片检验" color="bg-emerald-600" icon={CheckCircle2} trend="↑ 较上月 +0.4%" />
          <KpiCard label="安全预警(待处理)" value={recentAlerts.length} unit="条" sub="今日累计 2 条" color="bg-red-600" icon={ShieldAlert} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 月度产量图 */}
          <div className="card lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Activity size={14} className="text-blue-400" /> 月度产量：计划 vs 实际
              </h3>
              <span className="text-xs text-dark-400">2026年</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={productionStats} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="planned" name="计划片数" fill="#818cf8" radius={[3, 3, 0, 0]} />
                <Bar dataKey="actual" name="实际片数" fill="#3b82f6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 项目状态 */}
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <TrendingUp size={14} className="text-blue-400" /> 在产项目状态
            </h3>
            <div className="space-y-3">
              {projects.map(p => <ProjectStatusBar key={p.id} project={p} />)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 近7天日产 */}
          <div className="card lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Clock size={14} className="text-blue-400" /> 近7天日产量趋势
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={dailyProgress}>
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} domain={[0, 6]} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="planned" name="计划" stroke="#818cf8" strokeDasharray="4 4" fill="none" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="completed" name="完成" stroke="#3b82f6" fill="url(#grad1)" strokeWidth={2} dot={{ fill: "#3b82f6", r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* 瓶颈预警 */}
          <div className="card">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <AlertTriangle size={14} className="text-yellow-400" /> 当前瓶颈工序
            </h3>
            <div className="space-y-2.5">
              {bottleneckData.map(b => (
                <div key={b.process} className="bg-dark-700/50 rounded-lg px-3 py-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-dark-200">{b.process}</span>
                    <span className={clsx("text-[10px] px-1.5 py-0.5 rounded font-medium",
                      b.status === "瓶颈" ? "bg-red-900/60 text-red-400" :
                      b.status === "注意" ? "bg-yellow-900/60 text-yellow-400" :
                      "bg-emerald-900/60 text-emerald-400"
                    )}>{b.status}</span>
                  </div>
                  <div className="text-[10px] text-dark-500 flex justify-between">
                    <span>等待/处理 = {b.waitHours}/{b.processHours}h</span>
                    <span>{b.beamCount}片积压</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 台座实时状态 */}
        <div className="card">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Gauge size={14} className="text-blue-400" /> 台座实时状态（共 {pedestals.length} 座）
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2">
            {pedestals.map(p => (
              <div key={p.id} className={clsx(
                "rounded-lg px-2 py-2 text-center border",
                p.status === "生产中" ? "bg-blue-900/30 border-blue-700/50" :
                p.status === "维护" ? "bg-orange-900/30 border-orange-700/50" :
                "bg-dark-800 border-dark-700"
              )}>
                <div className="text-[10px] font-mono text-dark-400">{p.id}</div>
                <div className={clsx("text-xs font-medium mt-0.5",
                  p.status === "生产中" ? "text-blue-400" :
                  p.status === "维护" ? "text-orange-400" :
                  "text-dark-500"
                )}>{p.status}</div>
                {p.process && <div className="text-[9px] text-dark-500 mt-0.5 truncate">{p.process}</div>}
                {p.completion > 0 && (
                  <div className="mt-1.5 h-1 bg-dark-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${p.completion}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
