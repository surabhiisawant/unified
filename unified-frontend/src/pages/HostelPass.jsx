import React, { useState, useEffect } from "react";
import QRCode from "react-qr-code";
import "../App.css";

const HostelPass = () => {
  const [student] = useState({
    id: "STU12345",
    name: "Yogesh Rawat",
    hostel: "Boys Hostel A",
    room: "A-203",
  });

  const [status, setStatus] = useState("IN"); // IN | OUT
  const [logs, setLogs] = useState([]);
  const [permission, setPermission] = useState({
    type: "",
    reason: "",
    expectedReturn: "",
  });

  const handleCheckOut = () => {
    const entry = {
      type: "CHECK-OUT",
      time: new Date().toLocaleString(),
    };
    setLogs([entry, ...logs]);
    setStatus("OUT");
  };

  const handleCheckIn = () => {
    const entry = {
      type: "CHECK-IN",
      time: new Date().toLocaleString(),
    };
    setLogs([entry, ...logs]);
    setStatus("IN");
  };

  const submitPermission = (e) => {
    e.preventDefault();
    alert("Permission request submitted successfully!");
    setPermission({ type: "", reason: "", expectedReturn: "" });
  };

  return (
    <div className="page-container">
      <h2>🏨 Hostel Pass & Movement Tracking</h2>

      {/* Student Card */}
      <div className="card">
        <h3>{student.name}</h3>
        <p>ID: {student.id}</p>
        <p>{student.hostel} | Room {student.room}</p>
        <p>
          Current Status:{" "}
          <b style={{ color: status === "IN" ? "green" : "red" }}>
            {status}
          </b>
        </p>
      </div>

      {/* QR Code */}
      <div className="card center">
        <h4>Digital Hostel Pass</h4>
        <QRCode
          value={`${student.id}-${status}`}
          size={150}
        />
        <p style={{ fontSize: "12px" }}>
          Show this QR code at hostel gate
        </p>
      </div>

      {/* Check In / Out */}
      <div className="card center">
        {status === "IN" ? (
          <button className="btn danger" onClick={handleCheckOut}>
            Check Out
          </button>
        ) : (
          <button className="btn success" onClick={handleCheckIn}>
            Check In
          </button>
        )}
      </div>

      {/* Permission Request */}
      <div className="card">
        <h4>Request Permission</h4>
        <form onSubmit={submitPermission} className="form">
          <select
            required
            value={permission.type}
            onChange={(e) =>
              setPermission({ ...permission, type: e.target.value })
            }
          >
            <option value="">Select Type</option>
            <option value="Late Entry">Late Entry</option>
            <option value="Leave Request">Leave Request</option>
          </select>

          <input
            type="text"
            placeholder="Reason"
            required
            value={permission.reason}
            onChange={(e) =>
              setPermission({ ...permission, reason: e.target.value })
            }
          />

          <input
            type="datetime-local"
            required
            value={permission.expectedReturn}
            onChange={(e) =>
              setPermission({
                ...permission,
                expectedReturn: e.target.value,
              })
            }
          />

          <button className="btn">Submit Request</button>
        </form>
      </div>

      {/* Logs */}
      <div className="card">
        <h4>Movement Logs</h4>
        {logs.length === 0 && <p>No activity yet</p>}
        <ul className="logs">
          {logs.map((log, i) => (
            <li key={i}>
              <b>{log.type}</b> — {log.time}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HostelPass;
