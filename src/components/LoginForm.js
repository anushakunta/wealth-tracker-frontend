import React, { useContext, useState } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { TransactionContext } from "../context/TransactionContext";

export default function LoginForm() {
  const { login, register } = useContext(TransactionContext);
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("password");
  return (
    <Paper style={{ maxWidth: 420, margin: "100px auto", padding: 24 }}>
      <Typography variant="h5" gutterBottom>Wealth Tracker Login</Typography>
      <form style={{ display: "grid", gap: 12 }} onSubmit={(e)=>{e.preventDefault(); login(email,password)}}>
        <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <Button variant="contained" type="submit">Login</Button>
        <Button variant="text" onClick={() => register(email, password)}>Register</Button>
      </form>
    </Paper>
  );
}
