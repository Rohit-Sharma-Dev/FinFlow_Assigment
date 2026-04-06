import { useMemo } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import Card from "../components/ui/Card";
import IncomeExpenseBarChart from "../components/charts/IncomeExpenseBarChart";
import { formatCurrency } from "../utils/formatCurrency";
import { getLastNMonths, groupTransactionsByMonth } from "../utils/dateHelpers";

const Insights = () => {
  const transactions = useFinanceStore((state) => state.transactions);

  const insights = useMemo(() => {
    const expenses = transactions.filter((txn) => txn.type === "expense");
    const incomes = transactions.filter((txn) => txn.type === "income");

    const spendingByCategory = expenses.reduce((acc, txn) => {
      acc[txn.category] = (acc[txn.category] || 0) + txn.amount;
      return acc;
    }, {});

    const highestCategoryEntry = Object.entries(spendingByCategory).sort((a, b) => b[1] - a[1])[0];

    const biggestExpense = [...expenses].sort((a, b) => b.amount - a.amount)[0];

    const firstDate = transactions.length
      ? new Date(
          Math.min(...transactions.map((txn) => new Date(txn.date).getTime())),
        )
      : new Date();
    const daySpan = Math.max(
      1,
      Math.ceil((Date.now() - firstDate.getTime()) / (1000 * 60 * 60 * 24)),
    );
    const totalExpenses = expenses.reduce((sum, txn) => sum + txn.amount, 0);
    const totalIncome = incomes.reduce((sum, txn) => sum + txn.amount, 0);
    const savingsRate = totalIncome
      ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
      : "0.0";

    const grouped = groupTransactionsByMonth(transactions);
    const monthMap = new Map(grouped.map((m) => [m.monthKey, m]));
    const monthData = getLastNMonths(6).map((month) => ({
      month: month.month,
      income: monthMap.get(month.monthKey)?.income ?? 0,
      expense: monthMap.get(month.monthKey)?.expense ?? 0,
    }));

    const currentMonth = monthData[monthData.length - 1]?.expense ?? 0;
    const previousMonth = monthData[monthData.length - 2]?.expense ?? 0;
    const trendPercent = previousMonth
      ? (((currentMonth - previousMonth) / previousMonth) * 100).toFixed(0)
      : "0";

    return {
      highestCategory: highestCategoryEntry?.[0] || "N/A",
      highestCategoryValue: highestCategoryEntry?.[1] || 0,
      biggestExpense: biggestExpense?.amount || 0,
      averageDailySpend: totalExpenses / daySpan,
      savingsRate,
      monthData,
      trendPercent: Number(trendPercent),
    };
  }, [transactions]);

  const isHigherSpending = insights.trendPercent > 0;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Highest Spending Category">
          <p className="text-lg font-semibold">{insights.highestCategory}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {formatCurrency(insights.highestCategoryValue)}
          </p>
        </Card>
        <Card title="Biggest Single Expense">
          <p className="text-lg font-semibold text-rose-600">{formatCurrency(insights.biggestExpense)}</p>
        </Card>
        <Card title="Average Daily Spend">
          <p className="text-lg font-semibold">{formatCurrency(insights.averageDailySpend)}</p>
        </Card>
        <Card title="Savings Rate">
          <p className="text-lg font-semibold">{insights.savingsRate}%</p>
        </Card>
      </section>

      <Card title="Monthly Income vs Expense">
        <IncomeExpenseBarChart data={insights.monthData} />
      </Card>

      <Card title="Spending Trend">
        <p className={`text-base font-medium ${isHigherSpending ? "text-rose-600" : "text-emerald-600"}`}>
          You spent {Math.abs(insights.trendPercent)}% {isHigherSpending ? "more" : "less"} than last month.
        </p>
      </Card>
    </div>
  );
};

export default Insights;
