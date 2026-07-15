"use client";

import { Utensils, Car, ShoppingBag, Receipt, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Expense } from "@/app/actions/expense";

const categoryIcons: Record<string, any> = {
  "Food & Dining": { icon: Utensils, iconBg: "bg-red-100", iconColor: "text-red-600" },
  "Travel": { icon: Car, iconBg: "bg-green-100", iconColor: "text-green-600" },
  "Shopping": { icon: ShoppingBag, iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  "Utilities": { icon: Receipt, iconBg: "bg-orange-100", iconColor: "text-orange-600" },
  "Miscellaneous": { icon: IndianRupee, iconBg: "bg-slate-200", iconColor: "text-slate-700" }
};

export function ExpenseTable({ initialExpenses }: { initialExpenses: Expense[] }) {
  const transactions = initialExpenses;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-semibold text-slate-900 uppercase tracking-wider text-left bg-white">
              <th className="px-6 py-5">Date</th>
              <th className="px-6 py-5">Category</th>
              <th className="px-6 py-5">Description</th>
              <th className="px-6 py-5">Merchant</th>
              <th className="px-6 py-5">Payment</th>
              <th className="px-6 py-5 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx) => {
              const { icon: Icon, iconBg, iconColor } = categoryIcons[tx.category] || categoryIcons["Miscellaneous"];
              
              return (
              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-600">
                  {tx.date}
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", iconBg)}>
                      <Icon className={cn("w-4 h-4", iconColor)} />
                    </div>
                    <span className="text-sm font-medium text-slate-900">{tx.category}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-sm text-slate-600">
                  {tx.description}
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className="text-sm text-slate-900">{tx.merchant.split(" ")[0]}</span>
                  <br/>
                  <span className="text-sm text-slate-500">{tx.merchant.split(" ")[1] || ""}</span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 tracking-wider">
                    {tx.payment}
                  </span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap text-sm font-semibold text-slate-900 text-right">
                  {tx.amount}
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>
      
      <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white">
        <p className="text-sm text-slate-600">Showing 1 to 5 of 128 transactions</p>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 bg-slate-50">&lt;</button>
          <button className="w-8 h-8 rounded-lg bg-[#0033cc] text-white flex items-center justify-center text-sm font-medium">1</button>
          <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center justify-center text-sm font-medium">2</button>
          <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center justify-center text-sm font-medium">3</button>
          <span className="px-1 text-slate-400">...</span>
          <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center justify-center text-sm font-medium">26</button>
          <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50">&gt;</button>
        </div>
      </div>
    </div>
  );
}
