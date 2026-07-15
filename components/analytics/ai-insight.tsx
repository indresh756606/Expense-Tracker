"use client";

import { Sparkles } from "lucide-react";

export function AiSpendingInsight() {
  return (
    <div className="bg-blue-100/50 border border-blue-200 rounded-2xl p-6 flex items-start gap-4 mt-6">
      <div className="w-12 h-12 bg-[#0033cc] text-white rounded-xl flex items-center justify-center shrink-0">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="flex-1">
        <h3 className="text-base font-bold text-[#0033cc] mb-1">AI Spending Insight</h3>
        <p className="text-sm text-slate-700 leading-relaxed">
          Your spending on <strong>SaaS subscriptions</strong> has increased by 15% this month. You have 3 duplicate subscriptions in the entertainment category that could be consolidated.
        </p>
      </div>
      <div className="shrink-0">
        <button className="bg-[#0033cc] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors">
          Review Now
        </button>
      </div>
    </div>
  );
}
