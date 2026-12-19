import { NavLink, Outlet } from "react-router-dom";
import { useData } from "../context/DataContext";

export default function Layout() {
  const { loading, error, message, loadData } = useData();

  return (
    <div className="layout">
      <nav className="sidebar">
        <h1>Campus Flow</h1>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </nav>

      <main className="content">
        {loading && <p>Loading...</p>}
        {error && (
          <div className="error-box">
            <p>{error}</p>
            <button onClick={loadData}>Try again</button>
          </div>
        )}
        {!loading && !error && <Outlet />}
      </main>

      {message && <div className={`toast ${message.type}`}>{message.text}</div>}
    </div>
  );
}