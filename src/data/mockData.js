const categories = [
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Entertainment",
  "Utilities",
  "Rent",
  "Salary",
  "Freelance",
];

const expenseCategories = [
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Entertainment",
  "Utilities",
  "Rent",
];

const incomeCategories = ["Salary", "Freelance"];

const expenseDescriptions = {
  Food: ["Grocery shopping", "Lunch order", "Dinner at restaurant"],
  Transport: ["Cab fare", "Fuel refill", "Metro recharge"],
  Shopping: ["Clothing purchase", "Online shopping", "Home essentials"],
  Health: ["Pharmacy bill", "Doctor consultation", "Health checkup"],
  Entertainment: ["Movie tickets", "Streaming subscription", "Weekend outing"],
  Utilities: ["Electricity bill", "Internet bill", "Water bill"],
  Rent: ["Monthly house rent"],
};

const incomeDescriptions = {
  Salary: ["Monthly salary credit"],
  Freelance: ["Freelance project payment", "Consulting payout"],
};

const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomAmount = (category, type) => {
  if (type === "income") {
    if (category === "Salary") {
      return 70000 + Math.floor(Math.random() * 50000);
    }
    return 8000 + Math.floor(Math.random() * 42000);
  }

  switch (category) {
    case "Rent":
      return 15000 + Math.floor(Math.random() * 20000);
    case "Shopping":
      return 1500 + Math.floor(Math.random() * 9500);
    case "Health":
      return 500 + Math.floor(Math.random() * 7500);
    case "Utilities":
      return 800 + Math.floor(Math.random() * 4500);
    case "Entertainment":
      return 600 + Math.floor(Math.random() * 6000);
    case "Transport":
      return 200 + Math.floor(Math.random() * 3000);
    case "Food":
    default:
      return 250 + Math.floor(Math.random() * 3500);
  }
};

const randomDateInLastSixMonths = () => {
  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const start = sixMonthsAgo.getTime();
  const end = now.getTime();
  return new Date(start + Math.random() * (end - start));
};

const buildTransaction = (id, forceIncome = false) => {
  const type = forceIncome ? "income" : Math.random() < 0.25 ? "income" : "expense";
  const category =
    type === "income" ? randomFrom(incomeCategories) : randomFrom(expenseCategories);
  const description =
    type === "income"
      ? randomFrom(incomeDescriptions[category])
      : randomFrom(expenseDescriptions[category]);

  return {
    id: `txn-${id.toString().padStart(3, "0")}`,
    date: randomDateInLastSixMonths().toISOString(),
    amount: randomAmount(category, type),
    category,
    type,
    description,
  };
};

const fixedIncomeTransactions = Array.from({ length: 12 }, (_, idx) =>
  buildTransaction(idx + 1, true),
);

const mixedTransactions = Array.from({ length: 38 }, (_, idx) =>
  buildTransaction(idx + 13, false),
);

export const mockTransactions = [...fixedIncomeTransactions, ...mixedTransactions]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 50);

export { categories };
