import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f6f7fb",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "380px",
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ marginBottom: "5px" }}>Unified</h1>
        <p style={{ color: "#6b7280", marginBottom: "25px" }}>
          Student Onboarding & Support Platform
        </p>

        <input placeholder="Email" style={inputStyle} />
        <input placeholder="Password" type="password" style={inputStyle} />

        <button
          style={btnStyle}
          onClick={() => navigate("/student/dashboard")}
        >
          Login as Student
        </button>

        <button
          style={{ ...btnStyle, background: "#111827" }}
          onClick={() => navigate("/admin/dashboard")}
        >
          Login as Admin
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "14px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#2563eb",
  color: "white",
  fontSize: "15px",
  cursor: "pointer",
  marginBottom: "12px",
};
