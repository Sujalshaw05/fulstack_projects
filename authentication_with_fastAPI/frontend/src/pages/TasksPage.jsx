
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TaskCard from "../components/tasks/TaskCard";
import TaskModal from "../components/tasks/TaskModal";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";

export default function TasksPage() {
  const { logout }        = useAuth();
  const navigate          = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [modal, setModal] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { setTasks((await api.get("/tasks/")).data); }
    catch { setError("Failed to load tasks"); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!confirm("Delete this task?")) return;
    try { await api.delete(`/tasks/${id}`); load(); }
    catch { setError("Failed to delete task"); }
  };

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", padding: 24 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ color: "#f1f5f9", margin: 0 }}>🗂 My Tasks</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <Button onClick={() => setModal("new")}>+ New Task</Button>
            <Button onClick={handleLogout} color="#334155">Logout</Button>
          </div>
        </div>

        <Alert msg={error} type="error" />

        {loading && <p style={{ color: "#94a3b8", textAlign: "center" }}>Loading...</p>}

        {!loading && tasks.length === 0 && (
          <div style={{ background: "#1e293b", borderRadius: 12, padding: 32, textAlign: "center", color: "#94a3b8", border: "1px solid #334155" }}>
            No tasks yet. Click <strong>+ New Task</strong> to get started.
          </div>
        )}

        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={setModal} onDelete={del} />
        ))}
      </div>

      {modal && (
        <TaskModal
          task={modal === "new" ? null : modal}
          onClose={() => setModal(null)}
          onSave={() => { setModal(null); load(); }}
        />
      )}
    </div>
  );
}