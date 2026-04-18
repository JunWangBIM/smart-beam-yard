"use client";
import { Bell, Search, User, RefreshCw } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const [time] = useState(new Date().toLocaleString("zh-CN", {
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit",
  }));

  return (
    <header className="h-14 bg-dark-900/80 backdrop-blur-sm border-b border-dark-700 flex items-center px-6 gap-4 sticky top-0 z-40">
      <div className="flex-1">
        <h1 className="text-base font-semibold text-white leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-dark-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-dark-400 tabular-nums">{time}</span>

        <button className="w-8 h-8 rounded-lg bg-dark-800 hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
          <RefreshCw size={14} />
        </button>

        <div className="relative">
          <button className="w-8 h-8 rounded-lg bg-dark-800 hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors">
            <Bell size={14} />
          </button>
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">3</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-700 cursor-pointer transition-colors">
          <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
            <User size={10} className="text-white" />
          </div>
          <span className="text-xs text-dark-200">场长·李建国</span>
        </div>
      </div>
    </header>
  );
}
