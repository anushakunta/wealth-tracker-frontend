import React, { useContext, useState } from "react";
import { TextField, Button, MenuItem } from "@mui/material";
import { TransactionContext } from "../context/TransactionContext";

export default function AddTransaction() {
  const { addTransaction } = useContext(TransactionContext);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("salary");
  const [type, setType] = useState("income");
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));

  const submit = (e) => {
    e.preventDefault();
    if (!amount) return;
    addTransaction({ amount: parseFloat(amount), category, transaction_type: type, date });
    setAmount("");
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
      <TextField label="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} required />
      <TextField label="Category" value={category} onChange={e => setCategory(e.target.value)} select>
        {["salary","rent","groceries","investment","utilities"].map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
      </TextField>
      <TextField label="Type" value={type} onChange={e => setType(e.target.value)} select>
        <MenuItem value="income">Income</MenuItem>
        <MenuItem value="expense">Expense</MenuItem>
      </TextField>
      <TextField label="Date" type="date" value={date} onChange={e => setDate(e.target.value)} />
      <Button variant="contained" type="submit">Add</Button>
    </form>
  );
}
