"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Expense } from "@/app/actions/expense";

export function CategoryDistribution({ expenses }: { expenses: Expense[] }) {
  const parseAmount = (amt: string) => parseFloat(amt.replace(/[^0-9.-]+/g, "")) || 0;

  const categories: Record<string, number> = {};
  let totalSpent = 0;
  
  expenses.forEach(exp => {
    const amt = parseAmount(exp.amount);
    categories[exp.category] = (categories[exp.category] || 0) + amt;
    totalSpent += amt;
  });

  const data = Object.entries(categories)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    data.push({ name: 'No Data', value: 1 });
  }

  // A generic modern color palette
  const COLORS = ['#0033cc', '#3b82f6', '#0ea5e9', '#06b6d4', '#14b8a6', '#10b981', '#f59e0b', '#f97316'];

  return (
    <Card className="border-none shadow-sm rounded-2xl h-full flex flex-col">
      <div className="p-6 pb-2">
        <h3 className="text-lg font-semibold text-slate-900">Category Distribution</h3>
        <p className="text-sm text-slate-500 mt-1">Breakdown of your spending by category.</p>
      </div>
      <CardContent className="p-6 pt-0 flex-1 flex flex-col lg:flex-row items-center gap-8">
        <div className="relative w-48 h-48 lg:w-64 lg:h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: any, name: any) => {
                   if (name === 'No Data') return ['0', name];
                   return [`₹${value.toLocaleString('en-IN')}`, name];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xl font-bold text-slate-900">₹{totalSpent.toLocaleString('en-IN')}</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Spent</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 flex-1 w-full">
          {data.map((item, index) => {
            if (item.name === 'No Data') return null;
            const percentage = totalSpent > 0 ? Math.round((item.value / totalSpent) * 100) : 0;
            return (
              <div key={item.name} className="bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-sm font-medium text-slate-700">{item.name}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-slate-900">{percentage}%</span>
                  <span className="text-xs font-medium text-slate-500">₹{item.value.toLocaleString('en-IN')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
