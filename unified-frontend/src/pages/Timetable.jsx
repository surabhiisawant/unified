import React from "react";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

export default function Timetable() {

  const week = "Week 3 (Feb 19 - Feb 25)";

  const timetable = [
    {
      day: "Monday",
      classes: [
        { time: "9:00 - 10:00", subject: "AI Fundamentals", room: "Lab 2" },
        { time: "10:15 - 11:15", subject: "DBMS", room: "Room 105" },
        { time: "12:00 - 1:00", subject: "Maths", room: "Room 210" },
      ],
    },
    {
      day: "Tuesday",
      classes: [
        { time: "9:00 - 10:00", subject: "Python Programming", room: "Lab 1" },
        { time: "10:15 - 11:15", subject: "OS", room: "Room 102" },
        { time: "1:00 - 2:00", subject: "Mentoring Hour", room: "Mentor Room" },
      ],
    },
    {
      day: "Wednesday",
      classes: [
        { time: "9:00 - 10:00", subject: "DBMS Practical", room: "Lab 3" },
        { time: "10:15 - 11:15", subject: "AI Fundamentals", room: "Room 201" },
        { time: "12:00 - 1:00", subject: "Soft Skills", room: "Seminar Hall" },
      ],
    },
    {
      day: "Thursday",
      classes: [
        { time: "9:00 - 10:00", subject: "Maths", room: "Room 210" },
        { time: "10:15 - 11:15", subject: "Python Practical", room: "Lab 1" },
        { time: "12:00 - 1:00", subject: "Mini Project", room: "Project Lab" },
      ],
    },
    {
      day: "Friday",
      classes: [
        { time: "9:00 - 10:00", subject: "OS", room: "Room 102" },
        { time: "10:15 - 11:15", subject: "DBMS", room: "Room 105" },
        { time: "12:00 - 1:00", subject: "AI Practical", room: "Lab 2" },
      ],
    },
  ];

  const academicEvents = [
    { date: "Feb 20", event: "Assignment 1 Submission (DBMS)" },
    { date: "Feb 22", event: "Fee Payment Deadline" },
    { date: "Feb 24", event: "Mentor Review Meeting" },
    { date: "Feb 25", event: "Unit Test - AI Fundamentals" },
  ];

  return (
    <div style={{ padding: 30 }}>
      <h1>Weekly Timetable</h1>

      <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <FaCalendarAlt />
        <b>{week}</b>
      </div>

      <h2>Classes</h2>

      {timetable.map((day, i) => (
        <div key={i} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 10 }}>
          <h3>{day.day}</h3>

          {day.classes.map((c, j) => (
            <div key={j} style={{ display: "flex", gap: 15, marginBottom: 6 }}>
              <span><FaClock /> {c.time}</span>
              <b>{c.subject}</b>
              <span>{c.room}</span>
            </div>
          ))}
        </div>
      ))}

      <h2>Academic Calendar</h2>

      {academicEvents.map((e, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <b>{e.date}</b> — {e.event}
        </div>
      ))}
    </div>
  );
}
