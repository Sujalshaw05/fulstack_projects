
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import api from "../api/axios";
// import Input from "../components/ui/Input";
// import Button from "../components/ui/Button";
// import Alert from "../components/ui/Alert";
// const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });

// export default function RegisterPage() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   const submit = async () => {
//     setMsg(null); setLoading(true);
//     try {
//       await api.post("/auth/register", form);
//       setMsg({ type: "success", text: "Registered! Redirecting to login..." });
//       setTimeout(() => navigate("/login"), 1500);
//     } catch (e) {
//       setMsg({ type: "error", text: e.response?.data?.detail || "Registration failed" });
//     }
//     setLoading(false);
//   };

//   return (
//     <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
//       <div style={{ background: "#1e293b", borderRadius: 12, padding: 32, width: 380, border: "1px solid #334155" }}>
//         <h2 style={{ color: "#f1f5f9", margin: "0 0 24px", textAlign: "center" }}>🗂 Register</h2>
//         <Alert msg={msg?.text} type={msg?.type} />
//         <Input label="Name" value={form.name} onChange={set("name")} placeholder="John Doe" />
//         <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="john@example.com" />
//         <Input label="Password" type="password" value={form.password} onChange={set("password")} placeholder="••••••••" />
//         <div style={{ marginBottom: 12 }}>
//           <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 4 }}>Role</label>
//           <select
//             value={form.role}
//             onChange={set("role")}
//             style={{
//               width: "100%", padding: "9px 12px", borderRadius: 8,
//               border: "1px solid #334155", background: "#1e293b",
//               color: "#f1f5f9", fontSize: 14, boxSizing: "border-box",
//             }}
//           >
//             <option value="user">User</option>
//             <option value="admin">Admin</option>
//           </select>
//         </div>
//         <Button onClick={submit} disabled={loading} style={{ width: "100%", marginTop: 4 }}>
//           {loading ? "Registering..." : "Register"}
//         </Button>
//         <p style={{ color: "#94a3b8", textAlign: "center", marginTop: 16, fontSize: 13 }}>
//           Already have an account? <Link to="/login" style={{ color: "#6366f1" }}>Login</Link>
//         </p>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";

export default function RegisterPage() {
  const navigate       = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [msg, setMsg]   = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    setMsg(null); setLoading(true);
    try {
      await api.post("/auth/register", form);
      setMsg({ type: "success", text: "Registered! Redirecting to login..." });
      setTimeout(() => navigate("/login"), 1500);
    } catch (e) {
      setMsg({ type: "error", text: e.response?.data?.detail || "Registration failed" });
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#1e293b", borderRadius: 12, padding: 32, width: 380, border: "1px solid #334155" }}>
        <h2 style={{ color: "#f1f5f9", margin: "0 0 24px", textAlign: "center" }}>🗂 Register</h2>
        <Alert msg={msg?.text} type={msg?.type} />
        <Input label="Name" value={form.name} onChange={set("name")} placeholder="John Doe" />
        <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="john@example.com" />
        <Input label="Password" type="password" value={form.password} onChange={set("password")} placeholder="••••••••" />
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 4 }}>Role</label>
          <select
            value={form.role}
            onChange={set("role")}
            style={{
              width: "100%", padding: "9px 12px", borderRadius: 8,
              border: "1px solid #334155", background: "#1e293b",
              color: "#f1f5f9", fontSize: 14, boxSizing: "border-box",
            }}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <Button onClick={submit} disabled={loading} style={{ width: "100%", marginTop: 4 }}>
          {loading ? "Registering..." : "Register"}
        </Button>
        <p style={{ color: "#94a3b8", textAlign: "center", marginTop: 16, fontSize: 13 }}>
          Already have an account? <Link to="/login" style={{ color: "#6366f1" }}>Login</Link>
        </p>
      </div>
    </div>
  );
}