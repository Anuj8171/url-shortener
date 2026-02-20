"use client";

import { useState } from "react";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400;500&display=swap');

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px #ff006650, 0 0 40px #ff006620; }
  50% { box-shadow: 0 0 40px #ff006690, 0 0 80px #ff006640; }
}
@keyframes morphBlob {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  50% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
}
@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
@keyframes colorShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes checkmark {
  0% { stroke-dashoffset: 100; }
  100% { stroke-dashoffset: 0; }
}
@keyframes successPop {
  0% { transform: scale(0.5); opacity: 0; }
  70% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
`;

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:ranaanuj585@gmail.com?subject=${encodeURIComponent(
      form.subject || "Contact from " + form.name
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;
    window.location.href = mailtoLink;
    setSent(true);
  };

  const inputStyle = (name) => ({
    width: "100%",
    background: focused === name ? "rgba(255,0,102,0.06)" : "rgba(255,255,255,0.03)",
    border: `1px solid ${focused === name ? "#ff0066" : "rgba(255,255,255,0.1)"}`,
    color: "#fff",
    padding: "14px 16px",
    fontFamily: "'DM Mono', monospace",
    fontSize: 14,
    outline: "none",
    transition: "all 0.25s ease",
    boxShadow: focused === name ? "0 0 20px rgba(255,0,102,0.15)" : "none",
  });

  return (
    <div style={{ minHeight: "100vh", background: "#080808", fontFamily: "'DM Mono', monospace", overflowX: "hidden", position: "relative" }}>
      <style>{styles}</style>

      {/* Background blobs */}
      <div style={{
        position: "fixed", width: 500, height: 500, top: "-10%", left: "-15%",
        background: "radial-gradient(circle, #ff006625, transparent 70%)",
        animation: "morphBlob 10s ease-in-out infinite", pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", width: 600, height: 600, bottom: "-20%", right: "-15%",
        background: "radial-gradient(circle, #7700ff20, transparent 70%)",
        animation: "morphBlob 13s ease-in-out infinite reverse", pointerEvents: "none",
      }} />

      {/* Top marquee */}
      <div style={{
        overflow: "hidden", background: "#ff0066", color: "#000",
        fontSize: 11, fontWeight: 900, padding: "5px 0", letterSpacing: 2,
      }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", width: "max-content" }}>
          {[...Array(6)].map((_, i) => (
            <span key={i} style={{ marginRight: 32, whiteSpace: "nowrap" }}>
              ★ GET IN TOUCH ★ OPEN TO WORK ★ LET'S COLLABORATE ★ SEND A MESSAGE ★
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "60px 24px 80px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64, animation: "slideUp 0.6s ease both" }}>
          <div style={{
            fontSize: 11, letterSpacing: 6, color: "#ff0066",
            marginBottom: 16, fontWeight: 500,
          }}>
            [ CONTACT.ME.EXE ]
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(40px, 8vw, 80px)",
            fontWeight: 800, lineHeight: 1, margin: "0 0 16px",
            background: "linear-gradient(135deg, #ff0066, #7700ff, #00ffcc, #ff0066)",
            backgroundSize: "300% 300%",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "colorShift 5s ease infinite",
          }}>
            LET'S TALK
          </h1>
          <p style={{ color: "#555", maxWidth: 420, margin: "0 auto", lineHeight: 1.8, fontSize: 14 }}>
            Got a project? A question? Or just want to say hey?
            Drop a message and I'll get back to you.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>

          {/* Left — Info Card */}
          <div style={{ animation: "slideUp 0.6s ease 0.2s both" }}>

            {/* Avatar / Name Card */}
            <div style={{
              border: "1px solid rgba(255,0,102,0.3)",
              background: "rgba(255,0,102,0.04)",
              padding: 32, marginBottom: 24,
              animation: "pulse-glow 4s ease-in-out infinite",
            }}>
              {/* Avatar initials */}
              <div style={{
                width: 72, height: 72,
                background: "linear-gradient(135deg, #ff0066, #7700ff)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800,
                color: "#fff", marginBottom: 20, animation: "float 4s ease-in-out infinite",
              }}>
                AR
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>
                Anuj Singh Rana
              </div>
              <div style={{ color: "#ff0066", fontSize: 12, letterSpacing: 3, marginBottom: 20, fontWeight: 500 }}>
                FULL STACK DEVELOPER
              </div>
              <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 20 }} />
              <a
                href="mailto:ranaanuj585@gmail.com"
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  color: "#999", textDecoration: "none", fontSize: 13,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#ff0066"}
                onMouseLeave={(e) => e.currentTarget.style.color = "#999"}
              >
                <span style={{ fontSize: 18 }}>✉</span>
                ranaanuj585@gmail.com
              </a>
            </div>

            {/* Info tiles */}
            {[
              { icon: "⚡", label: "Response Time", value: "Within 24hrs" },
              { icon: "🌏", label: "Location", value: "India" },
              { icon: "☁", label: "Status", value: "Open to Work" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "16px 20px", marginBottom: 10,
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "rgba(255,255,255,0.02)",
                  transition: "all 0.2s ease",
                  animation: `slideUp 0.5s ease ${0.3 + i * 0.1}s both`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,0,102,0.4)";
                  e.currentTarget.style.background = "rgba(255,0,102,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                }}
              >
                <span style={{ fontSize: 22 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: 10, color: "#444", letterSpacing: 3, marginBottom: 2 }}>{item.label}</div>
                  <div style={{ fontSize: 13, color: "#ccc" }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Right — Form */}
          <div style={{ animation: "slideUp 0.6s ease 0.35s both" }}>
            {!sent ? (
              <form onSubmit={handleSubmit}>
                <div style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.02)",
                  padding: 32,
                }}>
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 8 }}>
                      YOUR NAME *
                    </label>
                    <input
                      name="name"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("name")}
                    />
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 8 }}>
                      YOUR EMAIL *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("email")}
                    />
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 8 }}>
                      SUBJECT
                    </label>
                    <input
                      name="subject"
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={handleChange}
                      onFocus={() => setFocused("subject")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("subject")}
                    />
                  </div>

                  <div style={{ marginBottom: 28 }}>
                    <label style={{ display: "block", fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 8 }}>
                      MESSAGE *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me what's on your mind..."
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle("message"), resize: "vertical", minHeight: 120 }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: "100%", padding: "16px 24px",
                      background: "#ff0066", color: "#000",
                      border: "none", fontFamily: "'DM Mono', monospace",
                      fontSize: 13, fontWeight: 700, letterSpacing: 3,
                      cursor: "pointer", transition: "all 0.2s ease",
                      textTransform: "uppercase",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 8px 30px rgba(255,0,102,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    ✉ SEND MESSAGE
                  </button>

                  <p style={{ textAlign: "center", color: "#333", fontSize: 11, marginTop: 16, letterSpacing: 1 }}>
                    Opens your email client · ranaanuj585@gmail.com
                  </p>
                </div>
              </form>
            ) : (
              /* Success state */
              <div style={{
                border: "1px solid rgba(0,255,204,0.3)",
                background: "rgba(0,255,204,0.04)",
                padding: 48, textAlign: "center",
                animation: "successPop 0.5s ease both",
              }}>
                <div style={{ fontSize: 64, marginBottom: 20, animation: "float 3s ease-in-out infinite" }}>☁</div>
                <div style={{
                  fontFamily: "'Syne', sans-serif", fontSize: 28,
                  fontWeight: 800, marginBottom: 12,
                  color: "#00ffcc",
                }}>
                  Message Sent!
                </div>
                <p style={{ color: "#555", fontSize: 13, lineHeight: 1.8, marginBottom: 28 }}>
                  Your email client has opened with the message ready.
                  Hit send and Anuj will get back to you shortly.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  style={{
                    padding: "12px 28px", background: "transparent",
                    border: "1px solid rgba(0,255,204,0.4)", color: "#00ffcc",
                    fontFamily: "'DM Mono', monospace", fontSize: 12,
                    letterSpacing: 3, cursor: "pointer", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,255,204,0.1)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                >
                  SEND ANOTHER
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "20px 24px", textAlign: "center",
        color: "#333", fontSize: 11, letterSpacing: 2,
      }}>
        © {new Date().getFullYear()} ANUJ SINGH RANA · BUILT WITH NEXT.JS
      </div>
    </div>
  );
}