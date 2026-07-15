import { ExpenseTable } from "@/components/history/expense-table";
import { Calendar as CalendarIcon, Filter, ChevronDown, ArrowUpDown } from "lucide-react";
import { getExpenses } from "@/app/actions/expense";
import { ExportButtons } from "@/components/history/export-buttons";

export default async function HistoryPage() {
  const expenses = await getExpenses();

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Expense History</h1>
          <p className="text-slate-500 mt-1 text-sm font-medium">View and manage all your past expenditures.</p>
        </div>
        
        <ExportButtons expenses={expenses} />
      </div>
      
      <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-slate-700 mb-2">Date Range</label>
          <div className="relative">
            <CalendarIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0033cc]/20">
              <option>Last 30 Days</option>
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Year</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
        
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0033cc]/20">
              <option>All Categories</option>
              <option>Food & Dining</option>
              <option>Travel</option>
              <option>Shopping</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
        
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-slate-700 mb-2">Payment Method</label>
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0033cc]/20">
              <option>All Methods</option>
              <option>Card</option>
              <option>UPI</option>
              <option>Cash</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
        
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-slate-700 mb-2">Sort By</label>
          <div className="relative">
            <ArrowUpDown className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0033cc]/20">
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Highest Amount</option>
              <option>Lowest Amount</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>
      
      <ExpenseTable initialExpenses={expenses} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6">
          <p className="text-sm font-semibold text-[#0033cc] mb-1">Total for Selected Period</p>
          <p className="text-3xl font-bold text-[#0033cc]">₹10,768.00</p>
        </div>
        <div className="bg-green-50/50 border border-green-100 rounded-2xl p-6">
          <p className="text-sm font-semibold text-green-700 mb-1">Most Frequent Merchant</p>
          <p className="text-3xl font-bold text-green-700">Swiggy</p>
        </div>
        <div className="bg-red-50/50 border border-red-100 rounded-2xl p-6">
          <p className="text-sm font-semibold text-red-700 mb-1">Top Spending Category</p>
          <p className="text-3xl font-bold text-red-700">Dining (38%)</p>
        </div>
      </div>
    </div>
  );
}
