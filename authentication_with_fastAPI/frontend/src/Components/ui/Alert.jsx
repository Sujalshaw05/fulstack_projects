export default function Alert({ msg, type }) {
  if (!msg) return null;
  return (
    <div style={{
      padding: "10px 14px", borderRadius: 8, marginBottom: 12, fontSize: 13,
      background: type === "error" ? "#450a0a" : "#052e16",
      color: type === "error" ? "#fca5a5" : "#86efac",
      border: `1px solid ${type === "error" ? "#7f1d1d" : "#14532d"}`,
    }}>
      {msg}
    </div>
  );
}