import { Link, useLocation } from "react-router-dom";
import {
  ClipboardList,
  FileCheck,
  CalendarDays,
  Users,
  MessageCircle,
  Home,
} from "lucide-react";

export default function StudentLayout({ children }) {
  const location = useLocation();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f6f7fb" }}>
      
      {/* SIDEBAR */}
      <aside
        style={{
          width: "250px",
          background: "white",
          padding: "22px",
          borderRight: "1px solid #e5e7eb",
        }}
      >
        <h2 style={{ marginBottom: "28px", fontWeight: "700" }}>
          Unified
        </h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <NavLink to="/student/dashboard" icon={<Home size={18} />} />
          <NavLink to="/student/onboarding" icon={<ClipboardList size={18} />} />
          <NavLink to="/student/documents" icon={<FileCheck size={18} />} />
          <NavLink to="/student/timetable" icon={<CalendarDays size={18} />} />
          <NavLink to="/student/mentoring" icon={<Users size={18} />} />
          <NavLink to="/student/chatbot" icon={<MessageCircle size={18} />} />
          <NavLink to="/student/hostel" icon={<Home size={18} />} />
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "28px" }}>
        
        {/* SINGLE TOP HEADER */}
        <div
          style={{
            background: "white",
            padding: "18px 22px",
            borderRadius: "14px",
            marginBottom: "26px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ margin: 0 }}>Welcome, Student 👋</h3>
          <span style={{ color: "#6b7280", fontSize: "14px" }}>
            Unified Onboarding Platform
          </span>
        </div>

        {/* PAGE CONTENT */}
        {children}
      </main>
    </div>
  );
}

/* ---------- NAV LINK ---------- */
function NavLink({ to, icon }) {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: active ? "#2563eb" : "#111827",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 14px",
        borderRadius: "10px",
        background: active ? "#eef2ff" : "#f9fafb",
        fontWeight: active ? "600" : "500",
      }}
    >
      {icon}
      {to.split("/").pop()}
    </Link>
  );
}
