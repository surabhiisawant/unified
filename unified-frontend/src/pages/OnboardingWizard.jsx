import React, { useState } from "react";
import StudentLayout from "../layouts/StudentLayout";

export default function OnboardingWizard() {
  const steps = [
    { title: "Fill Admission Form", desc: "Complete personal & academic details." },
    { title: "Upload Documents", desc: "Upload ID proof and marksheets." },
    { title: "Fee Payment", desc: "Pay fees and download receipt." },
    { title: "LMS Setup", desc: "Activate LMS account." },
    { title: "Hostel Application", desc: "Apply for hostel if needed." },
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState([]);

  const markComplete = () => {
    if (!completed.includes(activeStep)) {
      setCompleted([...completed, activeStep]);
    }
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const progress = Math.round((completed.length / steps.length) * 100);

  return (
    <StudentLayout>
      <div style={{ padding: 30 }}>
        <h1>Student Onboarding Wizard</h1>
        <p><b>{progress}% completed</b></p>

        {/* Steps list */}
        <div style={{ marginTop: 20 }}>
          <h2>Steps</h2>
          {steps.map((s, i) => (
            <div
              key={i}
              onClick={() => setActiveStep(i)}
              style={{
                padding: 12,
                border: "1px solid #ddd",
                marginBottom: 8,
                cursor: "pointer",
                background: i === activeStep ? "#eef2ff" : "white",
                borderRadius: 8
              }}
            >
              <b>{s.title}</b>
              <p style={{ margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Current Step */}
        <div style={{ marginTop: 20 }}>
          <h2>Current Step</h2>
          <h3>{steps[activeStep].title}</h3>
          <p>{steps[activeStep].desc}</p>

          <button
            onClick={markComplete}
            style={{
              padding: "10px 16px",
              border: "none",
              borderRadius: 6,
              background: "#4f46e5",
              color: "white",
              cursor: "pointer"
            }}
          >
            Mark Completed
          </button>
        </div>
      </div>
    </StudentLayout>
  );
}
