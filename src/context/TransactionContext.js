import React, { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState(null);

  const setAuthToken = (t) => {
    if (t) localStorage.setItem("token", t);
    else localStorage.removeItem("token");
    setToken(t || "");
  };

  const fetchTransactions = async () => {
    const res = await api.get("/transactions");
    setTransactions(res.data);
  };

  const login = async (email, password) => {
    try {
      const res = await api.post("/login", { email, password });
      setAuthToken(res.data.token);
      await fetchTransactions();
      setMessage("Logged in");
    } catch {
      setMessage("Login failed");
    }
  };

  const register = async (email, password) => {
    try {
      await api.post("/register", { email, password, password_confirmation: password });
      await login(email, password);
    } catch {
      setMessage("Registration failed");
    }
  };

  const logout = () => {
    setAuthToken("");
    setTransactions([]);
    setMessage("Logged out");
  };

  const addTransaction = async (tx) => {
    const res = await api.post("/transactions", { transaction: tx });
    setTransactions((prev) => [res.data, ...prev]);
  };

  const deleteTransaction = async (id) => {
    await api.delete(`/transactions/${id}`);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => { if (token) fetchTransactions(); }, [token]);

  return (
    <TransactionContext.Provider value={{
      token, transactions, message, setMessage,
      login, register, logout, addTransaction, deleteTransaction
    }}>
      {children}
    </TransactionContext.Provider>
  );
}
