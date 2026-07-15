"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { Expense } from "@/app/actions/expense";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function TopCategories({ expenses }: { expenses: Expense[] }) {
  const parseAmount = (amt: string) => parseFloat(amt.replace(/[^0-9.-]+/g, "")) || 0;

  const categories: Record<string, number> = {};
  let maxAmount = 0;
  
  expenses.forEach(exp => {
    const amt = parseAmount(exp.amount);
    categories[exp.category] = (categories[exp.category] || 0) + amt;
  });

  const data = Object.entries(categories)
    .map(([name, amount]) => {
      if (amount > maxAmount) maxAmount = amount;
      return { name, amount };
    })
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5); // top 5

  const COLORS = ["bg-[#0033cc]", "bg-green-600", "bg-red-700", "bg-orange-500", "bg-purple-600"];

  const enrichedData = data.map((d, i) => ({
    name: d.name,
    amount: `₹${d.amount.toLocaleString('en-IN')}`,
    percentage: maxAmount > 0 ? Math.round((d.amount / maxAmount) * 100) : 0,
    color: COLORS[i % COLORS.length]
  }));

  const exportReport = () => {
    const doc = new jsPDF();
    doc.text("Top Categories Report", 14, 20);
    
    autoTable(doc, {
      head: [["Category", "Amount"]],
      body: enrichedData.map(d => [d.name, d.amount]),
      startY: 30,
    });

    doc.save(`top_categories_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <Card className="border-none shadow-sm rounded-2xl h-full flex flex-col relative">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-base font-medium text-slate-900">Top Categories</CardTitle>
      </CardHeader>
      <CardContent className="p-6 pt-2 flex-1 flex flex-col justify-between">
        <div className="space-y-5">
          {enrichedData.length === 0 ? (
            <p className="text-sm text-slate-500">No data available.</p>
          ) : (
            enrichedData.map((cat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-slate-900">{cat.name}</span>
                  <span className="text-slate-600">{cat.amount}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.percentage}%` }} />
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="mt-8 text-center">
          <button 
            onClick={exportReport}
            className="text-sm font-semibold text-[#0033cc] flex items-center justify-center gap-2 mx-auto hover:underline"
          >
            Download Full Report <Download className="w-4 h-4" />
          </button>
        </div>
      </CardContent>

      <div className="absolute right-6 bottom-16 pointer-events-none opacity-0">
        {/* Hiding this floating button as it seems to be an old UI artifact */}
      </div>
    </Card>
  );
}
