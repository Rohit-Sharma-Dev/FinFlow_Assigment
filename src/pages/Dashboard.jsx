import { useMemo } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import BalanceLineChart from "../components/charts/BalanceLineChart";
import ExpensePieChart from "../components/charts/ExpensePieChart";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, getLastNMonths, groupTransactionsByMonth } from "../utils/dateHelpers";

const Dashboard = () => {
  const transactions = useFinanceStore((state) => state.transactions);

  const { totalIncome, totalExpense, totalBalance, savingsRate, sixMonthData, pieData, recent } =
    useMemo(() => {
      const totals = transactions.reduce(
        (acc, txn) => {
          if (txn.type === "income") {
            acc.totalIncome += txn.amount;
          } else {
            acc.totalExpense += txn.amount;
          }
          return acc;
        },
        { totalIncome: 0, totalExpense: 0 },
      );

      const totalBalance = totals.totalIncome - totals.totalExpense;
      const savingsRate = totals.totalIncome
        ? ((totalBalance / totals.totalIncome) * 100).toFixed(1)
        : "0.0";

      const grouped = groupTransactionsByMonth(transactions);
      const monthMap = new Map(grouped.map((m) => [m.monthKey, m]));
      const sixMonthData = getLastNMonths(6).map((month) => ({
        month: month.month,
        income: monthMap.get(month.monthKey)?.income ?? 0,
        expense: monthMap.get(month.monthKey)?.expense ?? 0,
        balance: monthMap.get(month.monthKey)?.balance ?? 0,
      }));

      const expenseByCategory = transactions
        .filter((txn) => txn.type === "expense")
        .reduce((acc, txn) => {
          acc[txn.category] = (acc[txn.category] || 0) + txn.amount;
          return acc;
        }, {});

      const pieData = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));

      const recent = [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

      return {
        totalIncome: totals.totalIncome,
        totalExpense: totals.totalExpense,
        totalBalance,
        savingsRate,
        sixMonthData,
        pieData,
        recent,
      };
    }, [transactions]);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Total Balance">
          <p className="text-2xl font-bold">{formatCurrency(totalBalance)}</p>
        </Card>
        <Card title="Total Income">
          <p className="text-2xl font-bold text-emerald-600">{formatCurrency(totalIncome)}</p>
        </Card>
        <Card title="Total Expenses">
          <p className="text-2xl font-bold text-rose-600">{formatCurrency(totalExpense)}</p>
        </Card>
        <Card title="Savings Rate">
          <p className="text-2xl font-bold">{savingsRate}%</p>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card title="Balance Trend (Last 6 Months)">
          <BalanceLineChart data={sixMonthData} />
        </Card>
        <Card title="Expense Breakdown">
          <ExpensePieChart data={pieData} />
        </Card>
      </section>

      <Card title="Recent Transactions">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Description</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((txn) => (
                <tr key={txn.id} className="border-b border-slate-100 dark:border-slate-800/70">
                  <td className="px-3 py-3">{formatDate(txn.date)}</td>
                  <td className="px-3 py-3">{txn.description}</td>
                  <td className="px-3 py-3">{txn.category}</td>
                  <td className="px-3 py-3">
                    <Badge color={txn.type === "income" ? "green" : "red"}>{txn.type}</Badge>
                  </td>
                  <td
                    className={`px-3 py-3 text-right font-semibold ${
                      txn.type === "income" ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {formatCurrency(txn.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
