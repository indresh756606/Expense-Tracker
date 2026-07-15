"use client";

import { Utensils, Car, Home, ShoppingBag, Receipt, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Expense } from "@/app/actions/expense";

function getCategoryIcon(category: string) {
  switch(category.toLowerCase()) {
    case 'food':
    case 'dining': return { icon: Utensils, bg: 'bg-orange-100', color: 'text-orange-600' };
    case 'travel': return { icon: Car, bg: 'bg-blue-100', color: 'text-blue-600' };
    case 'rent': return { icon: Home, bg: 'bg-red-100', color: 'text-red-600' };
    case 'shopping': return { icon: ShoppingBag, bg: 'bg-indigo-100', color: 'text-indigo-600' };
    case 'bills': return { icon: Receipt, bg: 'bg-purple-100', color: 'text-purple-600' };
    default: return { icon: CreditCard, bg: 'bg-slate-100', color: 'text-slate-600' };
  }
}

export function RecentTransactions({ expenses }: { expenses: Expense[] }) {
  // Take top 5 most recent expenses
  const transactions = expenses.slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mt-6">
      <div className="p-6 flex items-center justify-between border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-900">Recent Transactions</h3>
        <button className="text-sm font-medium text-[#0033cc] hover:underline">
          View All
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">
              <th className="px-6 py-4 rounded-tl-lg">Category</th>
              <th className="px-6 py-4">Vendor</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right rounded-tr-lg">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  No recent transactions found.
                </td>
              </tr>
            )}
            {transactions.map((tx) => {
              const { icon: Icon, bg, color } = getCategoryIcon(tx.category);
              
              return (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", bg)}>
                        <Icon className={cn("w-5 h-5", color)} />
                      </div>
                      <span className="font-medium text-slate-900">{tx.category}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {tx.merchant || tx.description || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {tx.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                      "bg-green-100 text-green-700"
                    )}>
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900 text-right">
                    {tx.amount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
