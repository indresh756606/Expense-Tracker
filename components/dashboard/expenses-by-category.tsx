"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MoreVertical } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Expense } from "@/app/actions/expense";

export function ExpensesByCategory({ expenses }: { expenses: Expense[] }) {
  const parseAmount = (amt: string) => parseFloat(amt.replace(/[^0-9.-]+/g, "")) || 0;

  const categories: Record<string, number> = {};
  expenses.forEach(exp => {
    categories[exp.category] = (categories[exp.category] || 0) + parseAmount(exp.amount);
  });

  const data = Object.entries(categories)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 6); // top 6 categories

  if (data.length === 0) {
    data.push({ name: 'No Data', amount: 0 });
  }

  return (
    <Card className="border-none shadow-sm rounded-2xl col-span-1 lg:col-span-2 overflow-hidden flex flex-col">
      <div className="p-6 pb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Expenses by Category</h3>
        <button className="text-slate-400 hover:text-slate-600">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
      <CardContent className="p-6 pt-0 flex-1 flex flex-col justify-end">
        <div className="h-[250px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value) => [`₹${value}`, 'Amount']}
              />
              <Bar dataKey="amount" fill="#0033cc" radius={[4, 4, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
