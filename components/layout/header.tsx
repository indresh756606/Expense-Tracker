import { Bell, Calendar, Search } from "lucide-react";
import { DatePickerButton } from "@/components/dashboard/date-picker-button";
import { Suspense } from "react";

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div className="flex-1 max-w-xl relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search transactions..."
          className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#0033cc]/20 transition-all"
        />
      </div>

      <div className="flex items-center gap-4 ml-4">
        <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <Suspense fallback={<div className="w-9 h-9" />}>
          <DatePickerButton />
        </Suspense>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm font-medium text-slate-600">
            RS
          </div>
          <span className="text-sm font-medium text-slate-700">Rahul Sharma</span>
        </div>
      </div>
    </header>
  );
}
