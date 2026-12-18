import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../services/api";
import Alert from "../components/Alert";

export default function Login() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={user.role === "ADMIN" ? "/admin" : "/records"} replace />;

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const nextUser = await signIn(form);
      const fallback = nextUser.role === "ADMIN" ? "/admin" : "/records";
      navigate(location.state?.from?.pathname || fallback, { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand-mark">CR</div>
        <p className="eyebrow">FSD-47 · SECURE WORKSPACE</p>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to access shared records and updates.</p>
        <Alert>{error}</Alert>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" autoComplete="username" value={form.username} onChange={change} required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={change} required />
        <button className="button button-primary button-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <p className="auth-switch">New to the system? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
