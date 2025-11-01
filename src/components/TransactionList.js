import React, { useContext } from "react";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { TransactionContext } from "../context/TransactionContext";

export default function TransactionList() {
  const { transactions, deleteTransaction, logout } = useContext(TransactionContext);
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <h3>Transactions</h3>
        <button onClick={logout}>Logout</button>
      </div>
      <table width="100%" border="1" style={{ borderCollapse: "collapse" }}>
        <thead><tr><th>Date</th><th>Category</th><th>Type</th><th>Amount</th><th></th></tr></thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id}>
              <td>{new Date(t.date).toLocaleDateString()}</td>
              <td>{t.category}</td>
              <td>{t.transaction_type}</td>
              <td>${Number(t.amount).toFixed(2)}</td>
              <td><IconButton onClick={() => deleteTransaction(t.id)} aria-label="delete"><DeleteIcon /></IconButton></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
