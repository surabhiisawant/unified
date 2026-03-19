import AdminLayout from "../layouts/AdminLayout";

export default function AdminTickets() {
  const tickets = [
    {
      id: 1,
      studentId: "STU1023",
      name: "Rahul Patil",
      issue: "Document rejected",
      status: "Open",
    },
    {
      id: 2,
      studentId: "STU1041",
      name: "Ananya Sharma",
      issue: "Hostel pass not generated",
      status: "Open",
    },
  ];

  return (
    <AdminLayout>
      <h2>Student Support Tickets</h2>
      <p style={{ color: "#6b7280", marginBottom: 20 }}>
        Handle issues raised by students
      </p>

      <div style={card}>
        {tickets.map(ticket => (
          <div key={ticket.id} style={ticketCard}>
            <p><b>{ticket.name}</b> ({ticket.studentId})</p>
            <p>Issue: {ticket.issue}</p>
            <p>Status: <b>{ticket.status}</b></p>
            <button style={resolveBtn}>Mark as Resolved</button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

const card = {
  display: "grid",
  gap: 16,
};

const ticketCard = {
  background: "white",
  padding: 18,
  borderRadius: 14,
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
};

const resolveBtn = {
  marginTop: 10,
  padding: "8px 12px",
  borderRadius: 10,
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
};
