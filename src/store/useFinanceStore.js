import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mockTransactions } from "../data/mockData";

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  sortBy: "date",
  sortOrder: "desc",
};

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: "viewer",
      filters: defaultFilters,
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [{ ...transaction, id: `txn-${Date.now()}` }, ...state.transactions],
        })),
      editTransaction: (id, updatedTransaction) =>
        set((state) => ({
          transactions: state.transactions.map((txn) =>
            txn.id === id ? { ...txn, ...updatedTransaction } : txn,
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((txn) => txn.id !== id),
        })),
      setRole: (role) => set({ role }),
      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),
    }),
    {
      name: "finance-dashboard-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
