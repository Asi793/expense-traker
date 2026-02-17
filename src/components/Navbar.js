import { Link, useNavigate } from "react-router-dom";
import "./../styles/dashboard.css";


export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
  <div>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/explorer">Explorer</Link>
  </div>
  <button onClick={logout}>Logout</button>
</div>

  );
}
