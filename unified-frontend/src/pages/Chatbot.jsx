import React, { useEffect, useRef, useState } from "react";
import { FaRobot, FaUser, FaPaperPlane, FaHeadset } from "react-icons/fa";

// ✅ API URL FROM ENV
const API_URL = "http://localhost:5000/chat";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text:
        "Hi 👋 I’m Unified AI Assistant. How can I help you today?\n\nYou can ask about:\n• Onboarding steps\n• Document verification\n• Fee payment\n• Timetable & calendar\n• Hostel pass\n• Mentoring appointment booking",
      time: getTime(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = {
      role: "user",
      text: input.trim(),
      time: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: data.reply || "⚠️ Empty response from server",
          time: getTime(),
        },
      ]);
    } catch (err) {
      console.error("Chat error:", err);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            err.name === "AbortError"
              ? "⏱ Server timeout. Please try again."
              : "⚠️ Server not responding. Check backend & CORS.",
          time: getTime(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const escalateToAdmin = () => {
    setMessages((prev) => [
      ...prev,
      {
        role: "bot",
        text:
          "✅ Your issue has been escalated to Human Admin Support.\nA staff member will respond shortly.",
        time: getTime(),
      },
    ]);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.h1}>Unified AI Chatbox</h1>
          <p style={styles.sub}>24/7 AI Student Support</p>
        </div>

        <button style={styles.escalateBtn} onClick={escalateToAdmin}>
          <FaHeadset /> Escalate
        </button>
      </div>

      <div style={styles.chatBox}>
        <div style={styles.chatArea}>
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                ...styles.msgRow,
                justifyContent:
                  m.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              {m.role === "bot" && (
                <div style={styles.avatarBot}>
                  <FaRobot />
                </div>
              )}

              <div
                style={{
                  ...styles.msgBubble,
                  background: m.role === "user" ? "#4f46e5" : "white",
                  color: m.role === "user" ? "white" : "#111827",
                }}
              >
                <div style={{ whiteSpace: "pre-line", fontWeight: 700 }}>
                  {m.text}
                </div>
                <div style={styles.time}>{m.time}</div>
              </div>

              {m.role === "user" && (
                <div style={styles.avatarUser}>
                  <FaUser />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ ...styles.msgRow, justifyContent: "flex-start" }}>
              <div style={styles.avatarBot}>
                <FaRobot />
              </div>
              <div style={styles.typingBubble}>Typing…</div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        <div style={styles.inputBar}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your question..."
            style={styles.input}
          />
          <button
            onClick={sendMessage}
            style={styles.sendBtn}
            disabled={isTyping}
          >
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
}

// TIME FUNCTION
function getTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ✅ FIXED: STYLES OBJECT
const styles = {
  page: {
    height: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "20px",
    fontFamily: "sans-serif",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  h1: { margin: 0 },

  sub: {
    margin: 0,
    fontSize: "14px",
    color: "#9ca3af",
  },

  escalateBtn: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  chatBox: {
    display: "flex",
    flexDirection: "column",
    height: "85%",
    background: "#1f2937",
    borderRadius: "10px",
    overflow: "hidden",
  },

  chatArea: {
    flex: 1,
    padding: "10px",
    overflowY: "auto",
  },

  msgRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
  },

  msgBubble: {
    padding: "10px",
    borderRadius: "10px",
    maxWidth: "60%",
  },

  time: {
    fontSize: "10px",
    marginTop: "5px",
    opacity: 0.6,
  },

  avatarBot: {
    marginRight: "8px",
  },

  avatarUser: {
    marginLeft: "8px",
  },

  typingBubble: {
    padding: "10px",
    background: "#374151",
    borderRadius: "10px",
  },

  inputBar: {
    display: "flex",
    borderTop: "1px solid #374151",
  },

  input: {
    flex: 1,
    padding: "10px",
    border: "none",
    outline: "none",
  },

  sendBtn: {
    background: "#4f46e5",
    color: "white",
    border: "none",
    padding: "10px",
    cursor: "pointer",
  },
};