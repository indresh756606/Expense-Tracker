"use client";

import { Card, CardContent } from "@/components/ui/card";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Expense } from "@/app/actions/expense";

export function MonthlyGrowth({ expenses }: { expenses: Expense[] }) {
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
      // Convert YYYY-MM to short month name, e.g. "JAN"
      const date = new Date(`${month}-01`);
      return {
        month: date.toLocaleString('default', { month: 'short' }).toUpperCase(),
        amount,
        rawMonth: month
      };
    });

  if (data.length === 0) {
    data.push({ month: 'NO DATA', amount: 0, rawMonth: '' });
  }

  // Calculate growth vs previous month
  let growthText = "0% vs previous month";
  let isPositive = false;
  if (data.length >= 2) {
    const lastMonthAmount = data[data.length - 1].amount;
    const prevMonthAmount = data[data.length - 2].amount;
    
    if (prevMonthAmount > 0) {
      const growth = ((lastMonthAmount - prevMonthAmount) / prevMonthAmount) * 100;
      isPositive = growth > 0;
      growthText = `${growth > 0 ? '+' : ''}${growth.toFixed(1)}% vs previous month`;
    }
  }

  return (
    <Card className="border-none shadow-sm rounded-2xl h-full flex flex-col">
      <div className="p-6 pb-0 flex justify-between items-start">
        <div>
          <h3 className="text-base font-medium text-slate-900">Monthly Spending Growth</h3>
          <p className="text-sm text-slate-500 mt-1">{growthText}</p>
        </div>
        <div className="text-right">
          <span className={`inline-flex items-center text-sm font-semibold ${isPositive ? 'text-red-600' : 'text-green-600'}`}>
            {isPositive ? 'Needs Attention' : 'Optimized'}
          </span>
          <p className="text-xs text-slate-500 mt-1">AI Recommendation</p>
        </div>
      </div>
      <CardContent className="p-0 flex-1 pt-6">
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAmountGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0033cc" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0033cc" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                dy={10}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ display: 'none' }}
                formatter={(value: any) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']}
              />
              <Area 
                type="monotone" 
                dataKey="amount" 
                stroke="#0033cc" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorAmountGrowth)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
