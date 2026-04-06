const monthFormatter = new Intl.DateTimeFormat("en-IN", {
  month: "short",
  year: "numeric",
});

const dayFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export const formatDate = (dateString) => dayFormatter.format(new Date(dateString));

export const getMonthKey = (dateString) => {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

export const getMonthLabel = (dateString) => monthFormatter.format(new Date(dateString));

export const groupTransactionsByMonth = (transactions = []) => {
  const map = new Map();

  transactions.forEach((txn) => {
    const monthKey = getMonthKey(txn.date);

    if (!map.has(monthKey)) {
      map.set(monthKey, {
        monthKey,
        month: getMonthLabel(txn.date),
        income: 0,
        expense: 0,
        balance: 0,
      });
    }

    const entry = map.get(monthKey);
    if (txn.type === "income") {
      entry.income += txn.amount;
    } else {
      entry.expense += txn.amount;
    }
    entry.balance = entry.income - entry.expense;
  });

  return Array.from(map.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey));
};

export const getLastNMonths = (n = 6) => {
  const now = new Date();
  const months = [];

  for (let i = n - 1; i >= 0; i -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      monthKey: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      month: monthFormatter.format(date),
    });
  }

  return months;
};
