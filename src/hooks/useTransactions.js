import { useState, useEffect, useCallback } from 'react';
import { loadTransactions, saveTransactions } from '../utils/storage';

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => loadTransactions());

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = useCallback((transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  }, []);

  const addTransactions = useCallback((items) => {
    setTransactions((prev) => [...items, ...prev]);
  }, []);

  const removeTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateTransaction = useCallback((id, updates) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  return {
    transactions,
    addTransaction,
    addTransactions,
    removeTransaction,
    updateTransaction,
  };
}
