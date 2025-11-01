import React, { useContext, useMemo } from "react";
import { Card, CardContent } from "@mui/material";
import { Line } from "react-chartjs-2";
import { Chart, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from "chart.js";
import { TransactionContext } from "../context/TransactionContext";
Chart.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function Dashboard() {
  const { transactions } = useContext(TransactionContext);

  const { income, expenses, net, labels, dataIncome, dataExpense } = useMemo(() => {
    const income = transactions.filter(t => t.transaction_type === "income").reduce((s, t) => s + Number(t.amount), 0);
    const expenses = transactions.filter(t => t.transaction_type === "expense").reduce((s, t) => s + Number(t.amount), 0);
    const monthly = {};
    transactions.forEach(t => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
      if (!monthly[key]) monthly[key] = { income: 0, expense: 0 };
      monthly[key][t.transaction_type] += Number(t.amount);
    });
    const labels = Object.keys(monthly).sort();
    const dataIncome = labels.map(l => monthly[l].income);
    const dataExpense = labels.map(l => monthly[l].expense);
    return { income, expenses, net: income - expenses, labels, dataIncome, dataExpense };
  }, [transactions]);

  const chartData = { labels, datasets: [{ label: "Income", data: dataIncome }, { label: "Expense", data: dataExpense }] };

  return (
    <div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Card><CardContent><h3>Total Income</h3><h2>${income.toFixed(2)}</h2></CardContent></Card>
        <Card><CardContent><h3>Total Expenses</h3><h2>${expenses.toFixed(2)}</h2></CardContent></Card>
        <Card><CardContent><h3>Net</h3><h2>${net.toFixed(2)}</h2></CardContent></Card>
      </div>
      <div style={{ marginTop: 16 }}>
        <Line data={chartData} />
      </div>
    </div>
  );
}
