import { useEffect, useState } from "react";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import "../styles/explorer.css";

export default function Explorer() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTransactions();
  }, [search, category, page]);

  const fetchTransactions = async () => {
    const res = await API.get(
      `/transactions?page=${page}&search=${search}&category=${category}`
    );

    if (page === 1) setTransactions(res.data);
    else setTransactions((prev) => [...prev, ...res.data]);
  };

  return (
    <div className="container">
  <Navbar />

  <div className="card">
    <h2>Transaction Explorer</h2>

    <div className="filter-section">
      <input
        placeholder="Search..."
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      <select
        onChange={(e) => {
          setPage(1);
          setCategory(e.target.value);
        }}
      >
        <option>All</option>
        <option>Food</option>
        <option>Rent</option>
        <option>Transport</option>
      </select>
    </div>

    {transactions.length === 0 && <p>No Results Found</p>}

    {transactions.map((t) => (
      <div className="transaction-item" key={t._id}>
        {t.title} - ₹{t.amount}
      </div>
    ))}

    <button onClick={() => setPage(prev => prev + 1)}>
      Load More
    </button>
  </div>
</div>
  );
}
