import { useMemo, useState } from "react";
import { useFinanceStore } from "../store/useFinanceStore";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import { categories } from "../data/mockData";
import { formatDate } from "../utils/dateHelpers";
import { formatCurrency } from "../utils/formatCurrency";
import { notifySuccess } from "../components/ui/toast";

const initialForm = {
  date: new Date().toISOString().slice(0, 10),
  description: "",
  category: "Food",
  type: "expense",
  amount: "",
};

const Transactions = () => {
  const {
    transactions,
    role,
    filters,
    addTransaction,
    editTransaction,
    deleteTransaction,
    setFilters,
  } = useFinanceStore();

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const filteredTransactions = useMemo(() => {
    const result = transactions
      .filter((txn) => {
        const searchMatch =
          !filters.search ||
          txn.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          txn.category.toLowerCase().includes(filters.search.toLowerCase());
        const typeMatch = filters.type === "all" || txn.type === filters.type;
        const categoryMatch = filters.category === "all" || txn.category === filters.category;

        return searchMatch && typeMatch && categoryMatch;
      })
      .sort((a, b) => {
        const aValue = filters.sortBy === "amount" ? a.amount : new Date(a.date).getTime();
        const bValue = filters.sortBy === "amount" ? b.amount : new Date(b.date).getTime();

        return filters.sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      });

    return result;
  }, [transactions, filters]);

  const resetModal = () => {
    setIsOpen(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(initialForm);
    setIsOpen(true);
  };

  const openEditModal = (transaction) => {
    setEditingId(transaction.id);
    setForm({
      date: transaction.date.slice(0, 10),
      description: transaction.description,
      category: transaction.category,
      type: transaction.type,
      amount: String(transaction.amount),
    });
    setIsOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      amount: Number(form.amount),
      date: new Date(form.date).toISOString(),
    };

    if (editingId) {
      editTransaction(editingId, payload);
      notifySuccess("Transaction updated successfully");
    } else {
      addTransaction(payload);
      notifySuccess("Transaction added successfully");
    }

    resetModal();
  };

  const handleDelete = (id) => {
    deleteTransaction(id);
    notifySuccess("Transaction deleted");
  };

  return (
    <div className="space-y-4">
      <Card title="Transactions">
        <div className="grid gap-3 md:grid-cols-5">
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(event) => setFilters({ search: event.target.value })}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />

          <select
            value={filters.type}
            onChange={(event) => setFilters({ type: event.target.value })}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={filters.category}
            onChange={(event) => setFilters({ category: event.target.value })}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={filters.sortBy}
            onChange={(event) => setFilters({ sortBy: event.target.value })}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
          </select>

          <select
            value={filters.sortOrder}
            onChange={(event) => setFilters({ sortOrder: event.target.value })}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
        </div>

        {role === "admin" ? (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={openAddModal}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Add Transaction
            </button>
          </div>
        ) : null}
      </Card>

      <Card>
        {filteredTransactions.length === 0 ? (
          <p className="py-10 text-center text-slate-500 dark:text-slate-400">
            No transactions matched your filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Description</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Type</th>
                  <th className="px-3 py-2 text-right">Amount</th>
                  {role === "admin" ? <th className="px-3 py-2 text-right">Actions</th> : null}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((txn) => (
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
                    {role === "admin" ? (
                      <td className="px-3 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(txn)}
                            className="rounded border border-slate-300 px-2 py-1 text-xs hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(txn.id)}
                            className="rounded border border-rose-300 px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:hover:bg-rose-900/30"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        isOpen={isOpen}
        title={editingId ? "Edit Transaction" : "Add Transaction"}
        onClose={resetModal}
      >
        <form className="grid gap-3" onSubmit={handleSubmit}>
          <input
            type="date"
            value={form.date}
            onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
            required
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            required
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
          <select
            value={form.category}
            onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select
            value={form.type}
            onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <input
            type="number"
            min="0"
            placeholder="Amount"
            value={form.amount}
            onChange={(event) => setForm((prev) => ({ ...prev, amount: event.target.value }))}
            required
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            {editingId ? "Save Changes" : "Add Transaction"}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Transactions;
