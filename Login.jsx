import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { apiPost } from "../api/api.js";

export default function Login({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "demo@crimesense.ai", password: "secret" });
  const [error, setError] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await apiPost(`/auth/${mode === "login" ? "login" : "register"}`, form);
      onLogin(data);
    } catch {
      setError(mode === "login" ? "Login failed. Check email and password." : "Register failed. Try another email.");
    }
  }

  return (
    <main className="login-screen">
      <section className="login-panel">
        <div className="login-brand">
          <div className="brand-mark">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1>CrimeSense AI</h1>
            <span>Tamil Nadu public safety command center</span>
          </div>
        </div>
        <form className="login-form" onSubmit={submit}>
          {mode === "register" && (
            <label>
              <span>Name</span>
              <input name="name" onChange={updateField} placeholder="Officer name" value={form.name} />
            </label>
          )}
          <label>
            <span>Email ID</span>
            <input name="email" onChange={updateField} required type="email" value={form.email} />
          </label>
          <label>
            <span>Password</span>
            <input name="password" onChange={updateField} required type="password" value={form.password} />
          </label>
          {error && <strong className="error-message">{error}</strong>}
          <button className="primary-button" type="submit">
            {mode === "login" ? "Login" : "Register"}
          </button>
          <button className="link-button" onClick={() => setMode(mode === "login" ? "register" : "login")} type="button">
            {mode === "login" ? "Create new account" : "Already registered? Login"}
          </button>
        </form>
      </section>
    </main>
  );
}
