import { DashboardCards } from "@/components/dashboard/dashboard-cards";
import { ExpensesByCategory } from "@/components/dashboard/expenses-by-category";
import { SpendingTrend } from "@/components/dashboard/spending-trend";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { getExpenses } from "@/app/actions/expense";

export default async function Home(props: { searchParams: Promise<{ from?: string; to?: string }> }) {
  const searchParams = await props.searchParams;
  const expenses = await getExpenses(searchParams.from, searchParams.to);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Financial Overview</h1>
        <p className="text-slate-500 mt-1 text-sm font-medium">Your financial dashboard is ready.</p>
      </div>
      
      <DashboardCards expenses={expenses} />
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <ExpensesByCategory expenses={expenses} />
        <SpendingTrend expenses={expenses} />
      </div>

      <RecentTransactions expenses={expenses} />
      
    </div>
  );
}
