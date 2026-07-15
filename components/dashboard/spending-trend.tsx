"use client";

import { Card, CardContent } from "@/components/ui/card";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Expense } from "@/app/actions/expense";

export function SpendingTrend({ expenses }: { expenses: Expense[] }) {
  const parseAmount = (amt: string) => parseFloat(amt.replace(/[^0-9.-]+/g, "")) || 0;

  // Group by month
  const monthlyData: Record<string, number> = {};
  expenses.forEach(exp => {
    // exp.date is typically YYYY-MM-DD
    const month = exp.date.substring(0, 7); // YYYY-MM
    monthlyData[month] = (monthlyData[month] || 0) + parseAmount(exp.amount);
  });

  const data = Object.entries(monthlyData)
    .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
    .map(([month, amount]) => {
      // Convert YYYY-MM to short month name, e.g. "Jan"
      const date = new Date(`${month}-01`);
      return {
        month: date.toLocaleString('default', { month: 'short' }),
        amount,
        rawMonth: month
      };
    });

  if (data.length === 0) {
    data.push({ month: 'No Data', amount: 0, rawMonth: '' });
  }

  // Find peak month
  let peakMonth = data[0];
  data.forEach(d => {
    if (d.amount > peakMonth.amount) {
      peakMonth = d;
    }
  });

  return (
    <Card className="border-none shadow-sm rounded-2xl col-span-1 lg:col-span-1 overflow-hidden">
      <div className="p-6 pb-2">
        <h3 className="text-lg font-semibold text-slate-900">Spending Trend</h3>
        <p className="text-sm text-slate-500 mt-1">Visual comparison of monthly outflow.</p>
      </div>
      <CardContent className="p-6 pt-0">
        <div className="h-[150px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0033cc" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#0033cc" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ display: 'none' }}
                formatter={(value) => [`₹${value}`, 'Amount']}
              />
              <Area 
                type="monotone" 
                dataKey="amount" 
                stroke="#0033cc" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorAmount)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Peak Month</p>
            <p className="text-sm font-bold text-slate-900">{peakMonth.month}</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Consistency</p>
            <p className="text-sm font-bold text-green-600">High</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
