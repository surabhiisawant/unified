import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import OnboardingWizard from "./pages/OnboardingWizard";
import DocumentVerification from "./pages/DocumentVerification";
import Timetable from "./pages/Timetable";
import Mentoring from "./pages/Mentoring";
import Chatbot from "./pages/Chatbot";
import HostelPass from "./pages/HostelPass";

import AdminDashboard from "./pages/AdminDashboard";
import AdminDocuments from "./pages/AdminDocuments";
import AdminHostelLogs from "./pages/AdminHostelLogs";
import AdminTickets from "./pages/AdminTickets";

import StudentLayout from "./layouts/StudentLayout"; // ⚠️ make sure path is correct

function App() {
  return (
    <Router>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* STUDENT ROUTES WITH SIDEBAR */}
        <Route path="/student/dashboard" element={
          <StudentLayout><StudentDashboard /></StudentLayout>
        } />

        <Route path="/student/onboarding" element={
          <StudentLayout><OnboardingWizard /></StudentLayout>
        } />

        <Route path="/student/documents" element={
          <StudentLayout><DocumentVerification /></StudentLayout>
        } />

        <Route path="/student/timetable" element={
          <StudentLayout><Timetable /></StudentLayout>
        } />

        <Route path="/student/mentoring" element={
          <StudentLayout><Mentoring /></StudentLayout>
        } />

        <Route path="/student/chatbot" element={
          <StudentLayout><Chatbot /></StudentLayout>
        } />

        <Route path="/student/hostel" element={
          <StudentLayout><HostelPass /></StudentLayout>
        } />

        {/* ADMIN ROUTES */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/documents" element={<AdminDocuments />} />
        <Route path="/admin/hostel-logs" element={<AdminHostelLogs />} />
        <Route path="/admin/tickets" element={<AdminTickets />} />

      </Routes>
    </Router>
  );
}

export default App;
