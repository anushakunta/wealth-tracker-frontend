import React, { useContext } from "react";
import { Container, Snackbar, Alert } from "@mui/material";
import Dashboard from "./components/Dashboard";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import LoginForm from "./components/LoginForm";
import { TransactionContext } from "./context/TransactionContext";

export default function App() {
  const { token, message, setMessage } = useContext(TransactionContext);
  if (!token) return <LoginForm />;
  return (
    <Container>
      <h2 style={{ margin: "20px 0" }}>Wealth Tracker</h2>
      <Dashboard />
      <AddTransaction />
      <TransactionList />
      <Snackbar open={!!message} autoHideDuration={3000} onClose={() => setMessage(null)}>
        <Alert severity="info">{message}</Alert>
      </Snackbar>
    </Container>
  );
}
