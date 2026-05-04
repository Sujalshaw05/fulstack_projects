
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";

export default function LoginPage() {
  const { login }        = useAuth();
  const navigate         = useNavigate();
  const [form, setForm]  = useState({ email: "", password: "" });
  const [error, setError]= useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    setError(null); setLoading(true);
    try {
      const body = new URLSearchParams();
      body.append("username", form.email);
      body.append("password", form.password);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        body,
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      login(data.access_token);
      navigate("/tasks");
    } catch (e) {
      setError(e.response?.data?.detail || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#1e293b", borderRadius: 12, padding: 32, width: 380, border: "1px solid #334155" }}>
        <h2 style={{ color: "#f1f5f9", margin: "0 0 24px", textAlign: "center" }}>🗂 Login</h2>
        <Alert msg={error} type="error" />
        <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="john@example.com" />
        <Input label="Password" type="password" value={form.password} onChange={set("password")} placeholder="••••••••" />
        <Button onClick={submit} disabled={loading} style={{ width: "100%", marginTop: 4 }}>
          {loading ? "Logging in..." : "Login"}
        </Button>
        <p style={{ color: "#94a3b8", textAlign: "center", marginTop: 16, fontSize: 13 }}>
          No account? <Link to="/register" style={{ color: "#6366f1" }}>Register</Link>
        </p>
      </div>
    </div>
  );
}