"use client";

import { useState, useEffect, useRef } from "react";

const glitchKeyframes = `
@keyframes glitch1 {
  0%, 100% { clip-path: inset(0 0 98% 0); transform: translate(-4px, 0); }
  20% { clip-path: inset(30% 0 50% 0); transform: translate(4px, 0); }
  40% { clip-path: inset(70% 0 10% 0); transform: translate(-4px, 0); }
  60% { clip-path: inset(10% 0 80% 0); transform: translate(4px, 0); }
  80% { clip-path: inset(60% 0 20% 0); transform: translate(-2px, 0); }
}
@keyframes glitch2 {
  0%, 100% { clip-path: inset(80% 0 2% 0); transform: translate(4px, 0); }
  20% { clip-path: inset(10% 0 70% 0); transform: translate(-4px, 0); }
  40% { clip-path: inset(50% 0 30% 0); transform: translate(4px, 0); }
  60% { clip-path: inset(20% 0 60% 0); transform: translate(-2px, 0); }
  80% { clip-path: inset(40% 0 40% 0); transform: translate(3px, 0); }
}
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(2deg); }
  66% { transform: translateY(-10px) rotate(-1deg); }
}
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes spin-reverse {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px #ff006680, 0 0 40px #ff006640; }
  50% { box-shadow: 0 0 60px #ff0066cc, 0 0 100px #ff006680, 0 0 140px #ff006640; }
}
@keyframes text-flicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }
  20%, 24%, 55% { opacity: 0.4; }
}
@keyframes slide-in-left {
  from { transform: translateX(-100px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes slide-in-right {
  from { transform: translateX(100px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes bounce-in {
  0% { transform: scale(0) rotate(-10deg); opacity: 0; }
  60% { transform: scale(1.2) rotate(3deg); opacity: 1; }
  80% { transform: scale(0.95) rotate(-1deg); }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes ripple {
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(4); opacity: 0; }
}
@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}
@keyframes particle {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-120px) scale(0); opacity: 0; }
}
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px) rotate(-2deg); }
  40% { transform: translateX(8px) rotate(2deg); }
  60% { transform: translateX(-4px) rotate(-1deg); }
  80% { transform: translateX(4px) rotate(1deg); }
}
@keyframes morphBlob {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
  50% { border-radius: 50% 60% 30% 60% / 40% 60% 40% 50%; }
  75% { border-radius: 70% 30% 60% 40% / 50% 70% 30% 60%; }
}
@keyframes colorShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes zoomIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
@keyframes neonFlicker {
  0%, 100% { text-shadow: 0 0 10px #ff006680, 0 0 20px #ff0066, 0 0 40px #ff0066; }
  50% { text-shadow: 0 0 5px #ff006640, 0 0 10px #ff006680; }
}
`;

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 4,
  duration: 2 + Math.random() * 3,
  size: 4 + Math.random() * 8,
}));

const skills = ["Next.js", "React", "TypeScript", "Node.js", "GraphQL", "AWS", "Figma", "MongoDB"];

export default function AboutPage() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [clickEffect, setClickEffect] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shake, setShake] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleClick = (e) => {
    setClickEffect({ x: e.clientX, y: e.clientY, id: Date.now() });
    setTimeout(() => setClickEffect(null), 700);
  };

  const handleNameClick = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  return (
    <>
      <style>{glitchKeyframes}</style>
      <div
        ref={containerRef}
        onClick={handleClick}
        className="min-h-screen bg-black text-white overflow-hidden relative cursor-none font-mono"
        style={{ fontFamily: "'Courier New', monospace" }}
      >
        {/* Custom cursor */}
        <div
          className="fixed w-5 h-5 rounded-full pointer-events-none z-50 mix-blend-difference"
          style={{
            left: cursorPos.x - 10,
            top: cursorPos.y - 10,
            background: "#ff0066",
            transition: "left 0.05s, top 0.05s",
            animation: "pulse-glow 2s infinite",
          }}
        />
        <div
          className="fixed w-10 h-10 rounded-full pointer-events-none z-40 border-2 border-pink-500 opacity-50"
          style={{
            left: cursorPos.x - 20,
            top: cursorPos.y - 20,
            transition: "left 0.15s, top 0.15s",
          }}
        />

        {/* Click ripple */}
        {clickEffect && (
          <div
            className="fixed pointer-events-none z-40 w-16 h-16 rounded-full border-2 border-pink-400"
            style={{
              left: clickEffect.x - 32,
              top: clickEffect.y - 32,
              animation: "ripple 0.7s ease-out forwards",
            }}
          />
        )}

        {/* Scanline effect */}
        <div
          className="fixed inset-0 pointer-events-none z-30 opacity-5"
          style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,0,102,0.15) 2px, rgba(255,0,102,0.15) 4px)",
          }}
        />
        <div
          className="fixed left-0 right-0 h-32 pointer-events-none z-30 opacity-10"
          style={{
            background: "linear-gradient(transparent, rgba(255,0,102,0.3), transparent)",
            animation: "scanline 4s linear infinite",
          }}
        />

        {/* Background blobs */}
        <div
          className="fixed opacity-20 pointer-events-none"
          style={{
            width: 500,
            height: 500,
            top: "10%",
            left: "-10%",
            background: "radial-gradient(circle, #ff0066, transparent 70%)",
            animation: "morphBlob 8s ease-in-out infinite",
          }}
        />
        <div
          className="fixed opacity-15 pointer-events-none"
          style={{
            width: 600,
            height: 600,
            bottom: "-10%",
            right: "-15%",
            background: "radial-gradient(circle, #7700ff, transparent 70%)",
            animation: "morphBlob 10s ease-in-out infinite reverse",
          }}
        />
        <div
          className="fixed opacity-10 pointer-events-none"
          style={{
            width: 400,
            height: 400,
            top: "50%",
            left: "40%",
            background: "radial-gradient(circle, #00ffcc, transparent 70%)",
            animation: "morphBlob 12s ease-in-out infinite 3s",
          }}
        />

        {/* Floating particles */}
        {particles.map((p) => (
          <div
            key={p.id}
            className="fixed rounded-full pointer-events-none"
            style={{
              left: `${p.left}%`,
              bottom: 0,
              width: p.size,
              height: p.size,
              background: p.id % 3 === 0 ? "#ff0066" : p.id % 3 === 1 ? "#7700ff" : "#00ffcc",
              animation: `particle ${p.duration}s ${p.delay}s ease-out infinite`,
              opacity: 0.6,
            }}
          />
        ))}

        {/* Spinning rings */}
        <div
          className="fixed pointer-events-none opacity-10"
          style={{
            top: "20%",
            right: "5%",
            width: 200,
            height: 200,
            border: "2px solid #ff0066",
            borderRadius: "50%",
            animation: "spin-slow 8s linear infinite",
          }}
        />
        <div
          className="fixed pointer-events-none opacity-10"
          style={{
            top: "20%",
            right: "5%",
            width: 160,
            height: 160,
            margin: 20,
            border: "2px dashed #00ffcc",
            borderRadius: "50%",
            animation: "spin-reverse 5s linear infinite",
          }}
        />

        {/* Marquee ticker */}
        <div className="fixed top-0 left-0 right-0 z-20 overflow-hidden bg-pink-600 text-black text-xs font-bold py-1">
          <div style={{ display: "flex", animation: "marquee 20s linear infinite", width: "max-content" }}>
            {[...Array(6)].map((_, i) => (
              <span key={i} className="mr-8 whitespace-nowrap">
                ★ FULL STACK DEV ★ PIXEL WIZARD ★ CODE ALCHEMIST ★ UI SORCERER ★ REACT NINJA ★ BUG SLAYER
              </span>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 pt-16 px-6 max-w-5xl mx-auto pb-24">

          {/* Hero Section */}
          <div className="mt-16 mb-20">
            <div
              className="text-xs tracking-widest text-pink-500 mb-4 uppercase"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? "none" : "translateY(-20px)",
                transition: "all 0.5s ease 0.2s",
                animation: "text-flicker 6s infinite 3s",
              }}
            >
              [ SYSTEM.ABOUT_ME.EXE ]
            </div>

            {/* Glitched Name */}
            <div
              className="relative inline-block mb-6 select-none"
              onClick={handleNameClick}
              style={{ cursor: "none" }}
            >
              <h1
                className="text-6xl md:text-8xl font-black uppercase leading-none"
                style={{
                  animation: shake ? "shake 0.6s ease" : isLoaded ? "bounce-in 0.8s ease 0.3s both" : "none",
                  letterSpacing: "-2px",
                  background: "linear-gradient(135deg, #ff0066, #7700ff, #00ffcc, #ff0066)",
                  backgroundSize: "300% 300%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "colorShift 4s ease infinite",
                }}
              >
                Anuj Singh Rana
              </h1>
              {/* Glitch layers */}
              <h1
                aria-hidden
                className="absolute inset-0 text-6xl md:text-8xl font-black uppercase leading-none text-cyan-400 opacity-70"
                style={{
                  animation: "glitch1 2s infinite",
                  letterSpacing: "-2px",
                  mixBlendMode: "screen",
                }}
              >
                Anuj Singh Rana
              </h1>
              <h1
                aria-hidden
                className="absolute inset-0 text-6xl md:text-8xl font-black uppercase leading-none text-pink-500 opacity-70"
                style={{
                  animation: "glitch2 2s infinite 0.1s",
                  letterSpacing: "-2px",
                  mixBlendMode: "screen",
                }}
              >
                Anuj Singh Rana
              </h1>
            </div>

            <div
              className="text-2xl md:text-4xl font-bold mb-8"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? "none" : "translateX(-60px)",
                transition: "all 0.6s ease 0.5s",
                animation: "neonFlicker 3s infinite 2s",
                color: "#ff0066",
              }}
            >
              Full Stack Developer
            </div>

            <p
              className="text-gray-400 max-w-xl text-lg leading-relaxed"
              style={{
                opacity: isLoaded ? 1 : 0,
                transition: "opacity 0.6s ease 0.7s",
              }}
            >
              I build things that break rules, bend pixels, and occasionally work on the first try.
              Currently obsessed with Next.js, TypeScript, and making UIs that slap.
            </p>
          </div>

          {/* Stats Section */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? "none" : "translateY(40px)",
              transition: "all 0.7s ease 0.9s",
            }}
          >
            {[
              { val: "5+", label: "Years Coding" },
              { val: "120+", label: "Projects Built" },
              { val: "∞", label: "Coffee Cups" },
              { val: "99%", label: "Vibe Check" },
            ].map((stat, i) => (
              <div
                key={i}
                className="relative border border-pink-900 p-6 group overflow-hidden"
                style={{
                  background: "rgba(255,0,102,0.05)",
                  transition: "all 0.3s ease",
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,0,102,0.15)";
                  e.currentTarget.style.borderColor = "#ff0066";
                  e.currentTarget.style.transform = "scale(1.05) rotate(1deg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,0,102,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,0,102,0.3)";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <div
                  className="text-4xl font-black mb-1"
                  style={{ color: "#ff0066", animation: "pulse-glow 3s infinite" }}
                >
                  {stat.val}
                </div>
                <div className="text-gray-500 text-sm uppercase tracking-widest">{stat.label}</div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, #ff0066, transparent)",
                    transition: "opacity 0.3s",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Skills Section */}
          <div className="mb-20">
            <h2
              className="text-3xl font-black mb-8 uppercase tracking-widest"
              style={{
                opacity: isLoaded ? 1 : 0,
                animation: isLoaded ? "slide-in-left 0.6s ease 1.1s both" : "none",
              }}
            >
              <span className="text-pink-500">//</span> STACK
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <div
                  key={skill}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="relative px-5 py-3 font-bold uppercase tracking-widest text-sm overflow-hidden"
                  style={{
                    border: hoveredSkill === skill ? "2px solid #00ffcc" : "2px solid rgba(255,255,255,0.1)",
                    color: hoveredSkill === skill ? "#000" : "#999",
                    background: hoveredSkill === skill ? "#00ffcc" : "transparent",
                    transform: hoveredSkill === skill ? "scale(1.1) rotate(-1deg)" : "scale(1)",
                    transition: "all 0.2s ease",
                    cursor: "none",
                    opacity: isLoaded ? 1 : 0,
                    animation: isLoaded ? `bounce-in 0.5s ease ${1.2 + i * 0.08}s both` : "none",
                  }}
                >
                  {skill}
                  {hoveredSkill === skill && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.3))",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          
          {/* CTA Section */}
          <div
            className="text-center relative"
            style={{
              opacity: isLoaded ? 1 : 0,
              animation: isLoaded ? "zoomIn 0.8s ease 2.2s both" : "none",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, rgba(255,0,102,0.1) 0%, transparent 70%)",
                animation: "pulse-glow 3s infinite",
              }}
            />
            <p className="text-gray-500 mb-6 text-sm uppercase tracking-widest">
              [ ready to build something insane? ]
            </p>
            <button
              className="relative px-12 py-4 font-black uppercase tracking-widest text-lg overflow-hidden"
              style={{
                background: "#ff0066",
                color: "#000",
                border: "none",
                cursor: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05) skewX(-3deg)";
                e.currentTarget.style.boxShadow = "0 0 40px #ff006680, 0 0 80px #ff006640";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span className="relative z-10">HIRE ME NOW</span>
              <div
                className="absolute inset-0 opacity-0 hover:opacity-30"
                style={{
                  background: "linear-gradient(135deg, white, transparent)",
                  transition: "opacity 0.2s",
                }}
              />
            </button>
          </div>
        </div>

        {/* Bottom ticker */}
        <div className="fixed bottom-0 left-0 right-0 z-20 overflow-hidden bg-purple-900 bg-opacity-80 text-cyan-300 text-xs py-1 border-t border-purple-700">
          <div style={{ display: "flex", animation: "marquee 15s linear infinite reverse", width: "max-content" }}>
            {[...Array(6)].map((_, i) => (
              <span key={i} className="mr-8 whitespace-nowrap">
                ◈ OPEN TO WORK ◈ REMOTE FRIENDLY ◈ BUILDING THE FUTURE ◈ git commit -m "ship it" ◈
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}