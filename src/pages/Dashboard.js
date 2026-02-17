import { useEffect, useState } from "react";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/transactions");
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const total = transactions.reduce(
    (sum, t) => sum + Number(t.amount), 0
  );

  const breakdown = transactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {});

  const deleteTransaction = async (id) => {
    await API.delete(`/transactions/${id}`);
    fetchData();
  };

  return (
    <div className="container">
  <Navbar />

  <div className="card">
    <h2>Total Expenses</h2>
    <h1 style={{ color: "#6366f1" }}>₹{total}</h1>
  </div>

  <div className="card">
    <h3>Category Breakdown</h3>
    {Object.keys(breakdown).map((cat) => (
      <div className="transaction-item" key={cat}>
        <span>{cat}</span>
        <span>₹{breakdown[cat]}</span>
      </div>
    ))}
  </div>

  <div className="card">
    <TransactionForm refresh={fetchData} />
  </div>

  <div className="card">
    <h3>Recent Transactions</h3>
    {transactions.map((t) => (
      <div className="transaction-item" key={t._id}>
        <span>{t.title}</span>
        <span>₹{t.amount}</span>
      </div>
    ))}
  </div>
</div>


  );
}
