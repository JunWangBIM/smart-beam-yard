"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  Activity,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Box,
  ChevronRight,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "总览仪表盘", icon: LayoutDashboard },
  { href: "/orders", label: "订单管理", icon: ClipboardList, badge: "M1" },
  { href: "/production", label: "生产计划", icon: Calendar, badge: "M2" },
  { href: "/progress", label: "实时进度", icon: Activity, badge: "M3" },
  { href: "/quality", label: "质量管理", icon: ShieldCheck, badge: "M4" },
  { href: "/safety", label: "安全管理", icon: AlertTriangle, badge: "M5" },
  { href: "/lifecycle", label: "梁片生命周期", icon: Layers, badge: "M6" },
  { href: "/digital-twin", label: "数字孪生", icon: Box, badge: "M7" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-dark-900 border-r border-dark-700 flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-dark-700">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Box size={16} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white leading-tight">智慧梁场</div>
            <div className="text-[10px] text-dark-400 leading-tight">Smart Beam Yard</div>
          </div>
        </div>
      </div>

      {/* 导航 */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group",
                active
                  ? "bg-blue-600/20 text-blue-400 border border-blue-600/30"
                  : "text-dark-300 hover:bg-dark-800 hover:text-white"
              )}
            >
              <Icon size={16} className={active ? "text-blue-400" : "text-dark-400 group-hover:text-dark-200"} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className={clsx(
                  "text-[9px] px-1.5 py-0.5 rounded font-mono",
                  active ? "bg-blue-600/30 text-blue-300" : "bg-dark-700 text-dark-400"
                )}>
                  {badge}
                </span>
              )}
              {active && <ChevronRight size={12} className="text-blue-400" />}
            </Link>
          );
        })}
      </nav>

      {/* 底部信息 */}
      <div className="px-4 py-3 border-t border-dark-700">
        <div className="text-[10px] text-dark-500 space-y-0.5">
          <div className="flex items-center justify-between">
            <span>系统状态</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              正常运行
            </span>
          </div>
          <div className="text-dark-600">v1.0.0 · 2026-04-18</div>
        </div>
      </div>
    </aside>
  );
}
