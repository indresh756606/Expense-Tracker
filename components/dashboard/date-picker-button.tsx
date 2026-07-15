"use client";

import { Calendar } from "lucide-react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";

export function DatePickerButton() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  // A very simplified mock dropdown since full shadcn components (Popover, Calendar) 
  // might not be completely scaffolded in the project yet.
  
  const handleSelectRange = (days: number) => {
    const params = new URLSearchParams(searchParams);
    
    if (days === 0) {
      params.delete('from');
      params.delete('to');
    } else {
      const today = new Date();
      const fromDate = new Date();
      fromDate.setDate(today.getDate() - days);
      
      params.set('from', fromDate.toISOString().split('T')[0]);
      params.set('to', today.toISOString().split('T')[0]);
    }
    
    router.push(`${pathname}?${params.toString()}`);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors relative"
        title="Filter by Date"
      >
        <Calendar className="w-5 h-5" />
        {searchParams.has('from') && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full"></span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
          <button onClick={() => handleSelectRange(0)} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">All Time</button>
          <button onClick={() => handleSelectRange(1)} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Today</button>
          <button onClick={() => handleSelectRange(7)} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Last 7 Days</button>
          <button onClick={() => handleSelectRange(30)} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Last 30 Days</button>
        </div>
      )}
    </div>
  );
}
