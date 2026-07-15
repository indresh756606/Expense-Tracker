"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { Expense } from "@/app/actions/expense";

export function PaymentUsage({ expenses }: { expenses: Expense[] }) {
  const parseAmount = (amt: string) => parseFloat(amt.replace(/[^0-9.-]+/g, "")) || 0;

  const methods: Record<string, number> = {};
  let totalSpent = 0;

  expenses.forEach(exp => {
    const amt = parseAmount(exp.amount);
    const method = exp.paymentMethod || 'Unknown';
    methods[method] = (methods[method] || 0) + amt;
    totalSpent += amt;
  });

  const data = Object.entries(methods)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    data.push({ name: 'No Data', value: 1 });
  }

  const COLORS = ['#0033cc', '#4ade80', '#cbd5e1', '#f59e0b', '#ec4899'];

  return (
    <Card className="border-none shadow-sm rounded-2xl h-full flex flex-col">
      <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base font-medium text-slate-900">Payment Usage</CardTitle>
      </CardHeader>
      <CardContent className="p-6 flex-1 flex flex-col items-center justify-center">
        <div className="w-48 h-48 mb-6 relative mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={0}
                outerRadius={90}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: any, name: any) => {
                  if (name === 'No Data') return ['0', name];
                  return [`₹${value.toLocaleString('en-IN')}`, name];
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="w-full space-y-3">
          {data.map((item, index) => {
            if (item.name === 'No Data') return null;
            const percentage = totalSpent > 0 ? Math.round((item.value / totalSpent) * 100) : 0;
            return (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-sm font-medium text-slate-600">{item.name}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-slate-900">{percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
