import AdminLayout from "../layouts/AdminLayout";

export default function AdminDocuments() {
  const documents = [
    {
      id: 1,
      studentId: "STU1023",
      name: "Rahul Patil",
      document: "Marksheet",
      status: "Pending",
    },
    {
      id: 2,
      studentId: "STU1041",
      name: "Ananya Sharma",
      document: "Aadhaar",
      status: "Pending",
    },
  ];

  return (
    <AdminLayout>
      <h2>Document Verification</h2>
      <p style={{ color: "#6b7280", marginBottom: 20 }}>
        Review and verify documents submitted by students
      </p>

      <div style={card}>
        <table style={table}>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Document</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.studentId}</td>
                <td>{doc.name}</td>
                <td>{doc.document}</td>
                <td>{doc.status}</td>
                <td>
                  <button style={approveBtn}>Approve</button>
                  <button style={rejectBtn}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

/* ---------------- STYLES ---------------- */

const card = {
  background: "white",
  padding: 18,
  borderRadius: 14,
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const approveBtn = {
  marginRight: 8,
  padding: "6px 10px",
  borderRadius: 8,
  border: "none",
  background: "#16a34a",
  color: "white",
  cursor: "pointer",
};

const rejectBtn = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "none",
  background: "#dc2626",
  color: "white",
  cursor: "pointer",
};
