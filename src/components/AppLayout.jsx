import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  function logout() {
    signOut();
    navigate("/login", { replace: true });
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/records">CRDUS <span>Conflict-Resolved Data Update System</span></NavLink>
        <nav className="nav-links">
          <NavLink to="/records">Records</NavLink>
          {user?.role === "ADMIN" && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="user-menu">
          <span>{user?.username} <small>{user?.role}</small></span>
          <button className="button button-ghost button-small" onClick={logout}>Sign out</button>
        </div>
      </header>
      <main className="main-content"><Outlet /></main>
      <footer className="footer">Conflict-Resolved Data Update System · FSD-47</footer>
    </div>
  );
}
