"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowDownIcon, ArrowUpIcon, Wallet, CalendarDays, TrendingUp, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Expense } from "@/app/actions/expense";

export function DashboardCards({ expenses }: { expenses: Expense[] }) {
  const parseAmount = (amt: string) => parseFloat(amt.replace(/[^0-9.-]+/g, "")) || 0;

  const totalExpense = expenses.reduce((acc, exp) => acc + parseAmount(exp.amount), 0);
  
  const today = new Date().toISOString().split('T')[0];
  const todaysSpending = expenses
    .filter(exp => exp.date === today)
    .reduce((acc, exp) => acc + parseAmount(exp.amount), 0);

  // Group by category to find the largest category
  const categories: Record<string, number> = {};
  expenses.forEach(exp => {
    categories[exp.category] = (categories[exp.category] || 0) + parseAmount(exp.amount);
  });
  
  let largestCategory = { name: "None", amount: 0 };
  Object.entries(categories).forEach(([name, amount]) => {
    if (amount > largestCategory.amount) {
      largestCategory = { name, amount };
    }
  });

  // Since we only have expenses, we'll calculate monthly average from total
  const uniqueMonths = new Set(expenses.map(e => e.date.substring(0, 7))).size || 1;
  const monthlyAvg = totalExpense / uniqueMonths;

  const cards = [
    {
      title: "TOTAL EXPENSE",
      amount: `₹${totalExpense.toLocaleString('en-IN')}`,
      trend: "",
      isPositive: false,
      icon: Wallet,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      title: "TODAY'S SPENDING",
      amount: `₹${todaysSpending.toLocaleString('en-IN')}`,
      trend: "",
      isPositive: false,
      icon: CalendarDays,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600"
    },
    {
      title: "MONTHLY AVG",
      amount: `₹${monthlyAvg.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      status: "On Track",
      isPositive: true,
      icon: TrendingUp,
      iconBg: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      title: "LARGEST CATEGORY",
      amount: `₹${largestCategory.amount.toLocaleString('en-IN')}`,
      subtitle: largestCategory.name,
      icon: CreditCard,
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
      isDanger: true,
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => (
        <Card key={i} className="border-none shadow-sm rounded-2xl overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-xl", card.iconBg)}>
                <card.icon className={cn("w-5 h-5", card.iconColor)} />
              </div>
              
              {card.trend && (
                <div className={cn("flex items-center text-sm font-medium", card.isPositive ? "text-green-600" : "text-red-500")}>
                  {card.isPositive ? <ArrowDownIcon className="w-3 h-3 mr-1" /> : <ArrowUpIcon className="w-3 h-3 mr-1" />}
                  {card.trend}
                </div>
              )}
              {card.status && (
                <div className="flex items-center text-sm font-medium text-green-600">
                  <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mr-1">
                     <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                  </div>
                  {card.status}
                </div>
              )}
              {card.subtitle && (
                <div className="text-sm font-medium text-slate-500">
                  {card.subtitle}
                </div>
              )}
            </div>
            
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase">{card.title}</p>
              <h3 className={cn("text-3xl font-bold tracking-tight", card.isDanger ? "text-red-600" : "text-slate-900")}>
                {card.amount}
              </h3>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
