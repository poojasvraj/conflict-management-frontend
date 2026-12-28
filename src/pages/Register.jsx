import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../services/api";
import Alert from "../components/Alert";

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      await signUp(form);
      setMessage("Account created. You can now sign in.");
      setTimeout(() => navigate("/login"), 900);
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
        <p className="eyebrow">GET STARTED</p>
        <h1>Create account</h1>
        <p className="muted">Register for a standard USER account.</p>
        <Alert>{error}</Alert>
        <Alert type="success">{message}</Alert>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" autoComplete="username" value={form.username} onChange={change} required minLength={3} maxLength={60} />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={change} required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={change} required minLength={8} maxLength={100} />
        <button className="button button-primary button-full" disabled={busy}>{busy ? "Creating account…" : "Register"}</button>
        <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
      </form>
    </div>
  );
}
