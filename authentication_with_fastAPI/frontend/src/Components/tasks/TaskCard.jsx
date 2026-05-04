import Button from "../ui/Button";

const statusColor = { pending: "#f59e0b", in_progress: "#6366f1", done: "#22c55e" };

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div style={{
      background: "#1e293b", borderRadius: 12, padding: 20,
      border: "1px solid #334155", marginBottom: 12,
      display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <span style={{ color: "#f1f5f9", fontWeight: 600, fontSize: 15 }}>{task.title}</span>
          <span style={{
            fontSize: 11, padding: "2px 8px", borderRadius: 99, fontWeight: 600,
            background: statusColor[task.status] + "22", color: statusColor[task.status],
          }}>
            {task.status.replace("_", " ")}
          </span>
        </div>
        {task.description && (
          <p style={{ color: "#94a3b8", margin: 0, fontSize: 13 }}>{task.description}</p>
        )}
        <p style={{ color: "#475569", margin: "6px 0 0", fontSize: 11 }}>
          Created: {new Date(task.created_at).toLocaleString()}
        </p>
      </div>
      <div style={{ display: "flex", gap: 6, marginLeft: 12 }}>
        <Button onClick={() => onEdit(task)} color="#0f172a" style={{ border: "1px solid #334155", fontSize: 13 }}>Edit</Button>
        <Button onClick={() => onDelete(task.id)} color="#7f1d1d" style={{ fontSize: 13 }}>Delete</Button>
      </div>
    </div>
  );
}
