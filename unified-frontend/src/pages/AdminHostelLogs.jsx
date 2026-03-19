import AdminLayout from "../layouts/AdminLayout";

export default function AdminHostelLogs() {
  const logs = [
    {
      id: 1,
      studentId: "STU1023",
      name: "Rahul Patil",
      room: "B-203",
      entry: "08:30 PM",
      exit: "07:15 AM",
    },
    {
      id: 2,
      studentId: "STU1041",
      name: "Ananya Sharma",
      room: "A-112",
      entry: "09:10 PM",
      exit: "-",
    },
  ];

  return (
    <AdminLayout>
      <h2>Hostel Logs</h2>
      <p style={{ color: "#6b7280", marginBottom: 20 }}>
        Monitor student hostel entry & exit activity
      </p>

      <div style={card}>
        <table style={table}>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Room</th>
              <th>Entry Time</th>
              <th>Exit Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td>{log.studentId}</td>
                <td>{log.name}</td>
                <td>{log.room}</td>
                <td>{log.entry}</td>
                <td>{log.exit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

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
