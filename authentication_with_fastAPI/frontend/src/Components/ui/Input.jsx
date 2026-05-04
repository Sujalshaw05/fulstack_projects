
export default function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 4 }}>
        {label}
      </label>
      <input
        {...props}
        style={{
          width: "100%", padding: "9px 12px", borderRadius: 8,
          border: "1px solid #334155", background: "#1e293b",
          color: "#f1f5f9", fontSize: 14, boxSizing: "border-box",
        }}
      />
    </div>
  );
}