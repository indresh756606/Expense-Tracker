"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, History, PieChart, Settings, PlusCircle, HelpCircle, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { AddExpenseModal } from "@/components/expenses/add-expense-modal";

const routes = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "History", icon: History, href: "/history" },
  { label: "Analytics", icon: PieChart, href: "/analytics" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <>
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-[#0033cc] tracking-tight">ExpenseAI</h1>
          <p className="text-xs text-slate-500 mt-1">Professional Finance</p>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                pathname === route.href
                  ? "bg-slate-50 text-[#0033cc] border-l-4 border-[#0033cc]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <route.icon className="w-5 h-5" />
              {route.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 space-y-4">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 bg-[#0033cc] text-white py-2.5 px-4 rounded-md font-medium text-sm hover:bg-blue-800 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Quick Add
          </button>

          <div className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">
              <HelpCircle className="w-5 h-5" />
              Help
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
      
      <AddExpenseModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </>
  );
}
