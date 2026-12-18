import { createContext, useContext, useEffect, useState } from "react";
import { fetchTransactions } from "../api/client";

const FinanceContext = createContext(null);

const STORAGE_KEY = "fintrack_transactions";

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Ошибка чтения localStorage:", error);
  }

  return [];
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [loading, setLoading] = useState(() => transactions.length === 0);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (transactions.length > 0) {
      return;
    }

    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchTransactions(controller.signal);

        if (!controller.signal.aborted) {
          setTransactions(data);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Не удалось загрузить операции.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
      } catch (error) {
        console.error("Ошибка сохранения данных:", error);
        setError("Не удалось сохранить данные.");
      }
    }
  }, [transactions, loading]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    return newTransaction.id;
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === id
          ? { ...transaction, ...updatedData }
          : transaction,
      ),
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id),
    );
  };

  const getTransaction = (id) =>
    transactions.find((transaction) => transaction.id === id);

  const value = {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransaction,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error("useFinance должен использоваться внутри FinanceProvider");
  }

  return context;
}
