import React, { useState } from "react";
import { FaUserTie, FaCalendarCheck, FaTimes } from "react-icons/fa";

export default function Mentoring() {
  const mentors = [
    {
      name: "Dr. Anita Morey",
      role: "Academic Mentor",
      department: "AI Department",
      expertise: "AI + Research Guidance",
      slots: ["Mon 2:00 PM", "Wed 11:00 AM", "Fri 1:00 PM"],
    },
    {
      name: "Prof. Snehal Patil",
      role: "Project Guide",
      department: "Computer Engineering",
      expertise: "Mini Project + Technical Doubts",
      slots: ["Tue 12:00 PM", "Thu 3:00 PM", "Sat 10:00 AM"],
    },
  ];

  const [selectedMentor, setSelectedMentor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [appointments, setAppointments] = useState([
    { mentor: "Dr. Anita Morey", slot: "Fri 1:00 PM", status: "Confirmed" },
  ]);

  const bookAppointment = () => {
    if (!selectedMentor || !selectedSlot) return;

    setAppointments((prev) => [
      ...prev,
      { mentor: selectedMentor.name, slot: selectedSlot, status: "Confirmed" },
    ]);

    setSelectedMentor(null);
    setSelectedSlot("");
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.h1}>Mentoring & Appointment Booking</h1>
          <p style={styles.sub}>
            Book mentor sessions for academic doubts, onboarding help, and guidance.
          </p>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Mentors */}
        <div style={styles.card}>
          <h2 style={styles.h2}>Available Mentors</h2>

          <div style={{ display: "grid", gap: 14 }}>
            {mentors.map((m, i) => (
              <div key={i} style={styles.mentorCard}>
                <div style={styles.mentorTop}>
                  <div style={styles.avatar}>
                    <FaUserTie />
                  </div>

                  <div style={{ flex: 1 }}>
                    <p style={styles.mentorName}>{m.name}</p>
                    <p style={styles.mentorRole}>
                      {m.role} • {m.department}
                    </p>
                  </div>

                  <button style={styles.btnPrimary} onClick={() => setSelectedMentor(m)}>
                    Book
                  </button>
                </div>

                <p style={styles.expertise}>
                  <b>Expertise:</b> {m.expertise}
                </p>

                <div style={styles.slotRow}>
                  {m.slots.map((slot, j) => (
                    <span key={j} style={styles.slotBadge}>
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Appointment History */}
        <div style={styles.card}>
          <h2 style={styles.h2}>My Appointments</h2>

          {appointments.length === 0 ? (
            <p style={{ color: "#6b7280" }}>No appointments booked yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {appointments.map((a, i) => (
                <div key={i} style={styles.appointment}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 900 }}>{a.mentor}</p>
                    <p style={{ margin: 0, color: "#6b7280" }}>{a.slot}</p>
                  </div>

                  <span style={styles.status}>{a.status}</span>
                </div>
              ))}
            </div>
          )}

          <div style={styles.tip}>
            💡 Mentoring history helps teachers track student progress and support.
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {selectedMentor && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2 style={{ margin: 0 }}>Book Appointment</h2>
              <button style={styles.closeBtn} onClick={() => setSelectedMentor(null)}>
                <FaTimes />
              </button>
            </div>

            <p style={{ marginTop: 8, color: "#6b7280" }}>
              Mentor: <b>{selectedMentor.name}</b>
            </p>

            <p style={{ fontWeight: 800, marginBottom: 10 }}>
              Select a slot:
            </p>

            <div style={styles.slotGrid}>
              {selectedMentor.slots.map((slot, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedSlot(slot)}
                  style={{
                    ...styles.slotBtn,
                    background: selectedSlot === slot ? "#4f46e5" : "white",
                    color: selectedSlot === slot ? "white" : "#111827",
                    borderColor: selectedSlot === slot ? "#4f46e5" : "#e5e7eb",
                  }}
                >
                  <FaCalendarCheck /> {slot}
                </button>
              ))}
            </div>

            <button style={styles.confirmBtn} onClick={bookAppointment}>
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: 30, background: "#f6f7fb", minHeight: "100vh" },

  header: { marginBottom: 18 },
  h1: { margin: 0, fontSize: 28, fontWeight: 900 },
  sub: { marginTop: 6, color: "#6b7280" },

  grid: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 18 },

  card: {
    background: "white",
    borderRadius: 18,
    padding: 18,
    border: "1px solid #e5e7eb",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },

  h2: { margin: 0, marginBottom: 12, fontSize: 18, fontWeight: 900 },

  mentorCard: {
    borderRadius: 18,
    border: "1px solid #e5e7eb",
    padding: 16,
    background: "#fbfbff",
  },

  mentorTop: { display: "flex", gap: 12, alignItems: "center" },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#eef2ff",
    border: "1px solid #c7d2fe",
    fontSize: 18,
  },

  mentorName: { margin: 0, fontWeight: 900, fontSize: 16 },
  mentorRole: { margin: 0, color: "#6b7280", fontWeight: 700, fontSize: 13 },

  btnPrimary: {
    padding: "10px 14px",
    borderRadius: 14,
    border: "none",
    background: "#4f46e5",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
  },

  expertise: { marginTop: 12, marginBottom: 10, color: "#374151", fontWeight: 600 },

  slotRow: { display: "flex", flexWrap: "wrap", gap: 8 },
  slotBadge: {
    padding: "8px 10px",
    borderRadius: 999,
    background: "white",
    border: "1px solid #e5e7eb",
    fontWeight: 800,
    fontSize: 12,
  },

  appointment: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
  },

  status: {
    padding: "8px 12px",
    borderRadius: 999,
    background: "#dcfce7",
    border: "1px solid #bbf7d0",
    fontWeight: 900,
    fontSize: 12,
    color: "#166534",
  },

  tip: {
    marginTop: 14,
    padding: 14,
    borderRadius: 14,
    background: "#ecfeff",
    border: "1px solid #a5f3fc",
    fontWeight: 700,
  },

  /* Modal */
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modal: {
    width: "520px",
    maxWidth: "100%",
    background: "white",
    borderRadius: 20,
    padding: 18,
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  closeBtn: {
    border: "none",
    background: "transparent",
    fontSize: 18,
    cursor: "pointer",
  },

  slotGrid: { display: "grid", gap: 10, marginTop: 10 },

  slotBtn: {
    padding: "12px 14px",
    borderRadius: 14,
    border: "2px solid #e5e7eb",
    cursor: "pointer",
    fontWeight: 900,
    display: "flex",
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  confirmBtn: {
    width: "100%",
    marginTop: 14,
    padding: "12px 14px",
    borderRadius: 14,
    border: "none",
    background: "#111827",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
  },
};
