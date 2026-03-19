import StudentLayout from "../layouts/StudentLayout";

export default function StudentDashboard() {
  return (
    <StudentLayout>
      {/* HEADER */}
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 6 }}>Student Dashboard</h2>
        <p style={{ color: "#6b7280" }}>
          Track your onboarding progress, documents, and timetable updates.
        </p>
      </div>

      {/* STATS CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 18,
        }}
      >
        <Card title="Onboarding Progress" value="65% Completed" />
        <Card title="Pending Documents" value="2 Documents" />
        <Card title="Upcoming Deadlines" value="Fee Payment – 2 days" />
      </div>

      {/* MAIN SECTION */}
      <div
        style={{
          marginTop: 25,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 18,
        }}
      >
        <div style={bigCard}>
          <h3 style={sectionTitle}>Checklist</h3>
          <ul style={{ lineHeight: "2" }}>
            <li>✅ Admission Form Submitted</li>
            <li>✅ Hostel Application Done</li>
            <li>⏳ Document Verification Pending</li>
            <li>⏳ LMS Access Setup Pending</li>
          </ul>
        </div>

        <div style={bigCard}>
          <h3 style={sectionTitle}>Smart Reminders</h3>
          <p>🔔 Fee payment due in 2 days</p>
          <p>🔔 Assignment 1 due tomorrow</p>
          <p>🔔 Mentor session scheduled Friday</p>
        </div>
      </div>
    </StudentLayout>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: 18,
        borderRadius: 14,
        boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <p style={{ margin: 0, color: "#6b7280", fontSize: 14 }}>{title}</p>
      <h2 style={{ margin: "10px 0 0 0" }}>{value}</h2>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const bigCard = {
  background: "white",
  padding: 18,
  borderRadius: 14,
  boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
};

const sectionTitle = {
  marginBottom: 12,
};
