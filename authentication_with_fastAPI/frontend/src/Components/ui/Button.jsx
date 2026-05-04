
export default function Button({ children, color = "#6366f1", style, ...props }) {
  return (
    <button
      {...props}
      style={{
        background: color, color: "#fff", border: "none", borderRadius: 8,
        padding: "9px 18px", cursor: "pointer", fontSize: 14, fontWeight: 600,
        opacity: props.disabled ? 0.5 : 1, ...style,
      }}
    >
      {children}
    </button>
  );
}