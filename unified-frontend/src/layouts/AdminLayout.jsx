import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileCheck,
  Home,
  Ticket,
  LogOut,
} from "lucide-react";

export default function AdminLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f6f7fb" }}>
      
      {/* SIDEBAR */}
      <aside
        style={{
          width: "260px",
          background: "white",
          padding: "20px",
          borderRight: "1px solid #e5e7eb",
        }}
      >
        <h2 style={{ marginBottom: 30 }}>Admin Panel</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Link to="/admin/dashboard" style={linkStyle}>
            <LayoutDashboard size={18} /> Dashboard
          </Link>

          <Link to="/admin/documents" style={linkStyle}>
            <FileCheck size={18} /> Documents
          </Link>

          <Link to="/admin/hostel-logs" style={linkStyle}>
            <Home size={18} /> Hostel Logs
          </Link>

          <Link to="/admin/tickets" style={linkStyle}>
            <Ticket size={18} /> Tickets
          </Link>

          <Link to="/" style={{ ...linkStyle, color: "#dc2626" }}>
            <LogOut size={18} /> Logout
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "30px" }}>
        <div
          style={{
            background: "white",
            padding: "18px 22px",
            borderRadius: "14px",
            marginBottom: "24px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ margin: 0 }}>Welcome, Admin 👋</h3>
          <p style={{ margin: 0, color: "#6b7280" }}>
            Unified Administration Panel
          </p>
        </div>

        {children}
      </main>
    </div>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#111827",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 12px",
  borderRadius: "10px",
  background: "#f9fafb",
};
