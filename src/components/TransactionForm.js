import { useState } from "react";
import API from "../utils/api";

export default function TransactionForm({ refresh }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
    notes: ""
  });

  const handleSubmit = async () => {
    await API.post("/transactions", form);
    setForm({ title: "", amount: "", category: "Food", date: "", notes: "" });
    refresh();
  };

  return (
    <div>
      <h3>Add Transaction</h3>

      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option>Food</option>
        <option>Rent</option>
        <option>Transport</option>
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <input
        placeholder="Notes"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}
