
import { useState } from "react";
import api from "../../api/axios";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";

export default function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState({
    title:       task?.title       || "",
    description: task?.description || "",
    status:      task?.status      || "pending",
  });
  const [error, setError] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async () => {
    setError(null);
    try {
      if (task) await api.patch(`/tasks/${task.id}`, form);
      else      await api.post("/tasks/", form);
      onSave();
    } catch (e) {
      setError(e.response?.data?.detail || "Failed to save task");
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#000a",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99,
    }}>
      <div style={{ background: "#1e293b", borderRadius: 12, padding: 24, width: 400, border: "1px solid #334155" }}>
        <h3 style={{ color: "#f1f5f9", margin: "0 0 16px" }}>{task ? "Edit Task" : "New Task"}</h3>
        <Alert msg={error} type="error" />
        <Input label="Title" value={form.title} onChange={set("title")} placeholder="Task title" />
        <Input label="Description" value={form.description} onChange={set("description")} placeholder="Optional" />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 4 }}>Status</label>
          <select value={form.status} onChange={set("status")} style={{
            width: "100%", padding: "9px 12px", borderRadius: 8,
            border: "1px solid #334155", background: "#1e293b", color: "#f1f5f9", fontSize: 14,
          }}>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button onClick={save} style={{ flex: 1 }}>Save</Button>
          <Button onClick={onClose} color="#334155" style={{ flex: 1 }}>Cancel</Button>
        </div>
      </div>
    </div>
  );
}