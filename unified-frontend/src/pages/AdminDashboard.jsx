import AdminLayout from "../layouts/AdminLayout";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <h2 style={{ marginBottom: "14px" }}>Admin Dashboard</h2>
      <p style={{ color: "#6b7280", marginBottom: "26px" }}>
        Manage students, verify documents, and monitor platform activity.
      </p>

      {/* STATS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "18px",
        }}
      >
        <Card title="Total Students" value="1,248" />
        <Card title="Pending Verifications" value="37" />
        <Card title="Active Faculty" value="82" />
        <Card title="System Alerts" value="3" />
      </div>

      {/* MAIN GRID */}
      <div
        style={{
          marginTop: "28px",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "18px",
        }}
      >
        {/* LEFT */}
        <div style={bigCard}>
          <h3>Recent Activities</h3>
          <ul style={{ lineHeight: "2" }}>
            <li>📄 Aadhaar verified for Student #1023</li>
            <li>📄 Marksheet rejected (blurry image)</li>
            <li>👨‍🎓 New student registered</li>
            <li>💰 Fee payment confirmed</li>
            <li>📢 Announcement sent to all students</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div style={bigCard}>
          <h3>Quick Actions</h3>
          <button style={actionBtn}>Verify Documents</button>
          <button style={actionBtn}>Manage Students</button>
          <button style={actionBtn}>Create Announcement</button>
          <button style={actionBtn}>View Reports</button>
        </div>
      </div>

      {/* TABLE */}
      <div style={{ marginTop: "28px", ...bigCard }}>
        <h3>Pending Document Verifications</h3>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th>Student</th>
              <th>Document</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rahul Patil</td>
              <td>Aadhaar</td>
              <td>Pending</td>
              <td>
                <button style={smallBtn}>Review</button>
              </td>
            </tr>
            <tr>
              <td>Ananya Sharma</td>
              <td>Marksheet</td>
              <td>Pending</td>
              <td>
                <button style={smallBtn}>Review</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

/* ---------- COMPONENTS ---------- */

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "18px",
        borderRadius: "14px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <p style={{ margin: 0, color: "#6b7280" }}>{title}</p>
      <h2 style={{ margin: "10px 0 0 0" }}>{value}</h2>
    </div>
  );
}

/* ---------- STYLES ---------- */

const bigCard = {
  background: "white",
  padding: "18px",
  borderRadius: "14px",
  boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
};

const actionBtn = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontWeight: "600",
};

const smallBtn = {
  padding: "6px 10px",
  borderRadius: "8px",
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  marginTop: "12px",
  borderCollapse: "collapse",
};

