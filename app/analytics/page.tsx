import { CategoryDistribution } from "@/components/analytics/category-distribution";
import { PaymentUsage } from "@/components/analytics/payment-usage";
import { MonthlyGrowth } from "@/components/analytics/monthly-growth";
import { TopCategories } from "@/components/analytics/top-categories";
import { AiSpendingInsight } from "@/components/analytics/ai-insight";
import { cn } from "@/lib/utils";
import { getExpenses } from "@/app/actions/expense";

export default async function AnalyticsPage(props: { searchParams: Promise<{ from?: string; to?: string }> }) {
  const searchParams = await props.searchParams;
  const expenses = await getExpenses(searchParams.from, searchParams.to);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Deep Insights</h1>
          <p className="text-slate-500 mt-1 text-sm font-medium">Advanced AI-driven expenditure analysis</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {/* Note: In a real app these buttons would update URL params like DatePickerButton */}
          <button className="px-6 py-2 rounded-lg bg-white shadow-sm text-sm font-semibold text-[#0033cc]">This Month</button>
          <button className="px-6 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">This Year</button>
          <button className="px-6 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Custom Range</button>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CategoryDistribution expenses={expenses} />
        </div>
        <div>
          <PaymentUsage expenses={expenses} />
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MonthlyGrowth expenses={expenses} />
        </div>
        <div>
          <TopCategories expenses={expenses} />
        </div>
      </div>
      
      <AiSpendingInsight />
    </div>
  );
}
