"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

// Code Snippets for different languages in the editor
const CODE_SNIPPETS = {
  python: `def solve_challenge(nums, target):
    # JudgeFlow Optimized Solution
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
  typescript: `function solveChallenge(nums: number[], target: number): number[] {
    // JudgeFlow Optimized Solution
    const seen = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement)!, i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`,
  cpp: `#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> solveChallenge(std::vector<int>& nums, int target) {
        // JudgeFlow Optimized Solution
        std::unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (seen.count(complement)) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
  rust: `use std::collections::HashMap;

pub fn solve_challenge(nums: Vec<i32>, target: i32) -> Vec<i32> {
    // JudgeFlow Optimized Solution
    let mut seen = HashMap::new();
    for (i, &num) in nums.iter().enumerate() {
        let complement = target - num;
        if let Some(&index) = seen.get(&complement) {
            return vec![index as i32, i as i32];
        }
        seen.insert(num, i);
    }
    vec![]
}`
};

type Language = keyof typeof CODE_SNIPPETS;

export default function Home() {
  // Navigation & UI States
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("python");
  const [editorCode, setEditorCode] = useState(CODE_SNIPPETS.python);
  const [activeTab, setActiveTab] = useState<"active" | "upcoming" | "finished">("active");
  
  // Submission Simulation States
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "queued" | "compiling" | "running" | "accepted">("idle");
  const [testCaseProgress, setTestCaseProgress] = useState(0);
  const [submissionPoints, setSubmissionPoints] = useState(0);

  // Leaderboard State
  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: "AlgoMaster", points: 4200, solved: 14, country: "🇺🇸", avatar: "A" },
    { rank: 2, name: "ByteCommander", points: 3950, solved: 13, country: "🇩🇪", avatar: "B" },
    { rank: 3, name: "PrismaWizard", points: 3820, solved: 13, country: "🇮🇳", avatar: "P" },
    { rank: 4, name: "NextJSGuru", points: 3500, solved: 12, country: "🇨🇦", avatar: "N" },
    { rank: 5, name: "RustRacer", points: 3410, solved: 11, country: "🇯🇵", avatar: "R" },
  ]);

  // Sync editor code when language changes
  const handleLanguageChange = (lang: Language) => {
    setSelectedLanguage(lang);
    setEditorCode(CODE_SNIPPETS[lang]);
  };

  // Run the judge execution flow simulator
  const runJudgeSimulation = () => {
    if (submissionStatus !== "idle") return;
    
    setSubmissionStatus("queued");
    setTestCaseProgress(0);

    // Queue Stage (1s)
    setTimeout(() => {
      setSubmissionStatus("compiling");
      
      // Compiling Stage (1.2s)
      setTimeout(() => {
        setSubmissionStatus("running");
        
        // Progressively run test cases (10 test cases)
        let tc = 0;
        const interval = setInterval(() => {
          tc += 1;
          setTestCaseProgress(tc);
          if (tc >= 10) {
            clearInterval(interval);
            setSubmissionStatus("accepted");
            setSubmissionPoints(100);
            
            // Add simulator user to leaderboard
            setLeaderboard((prev) => {
              const userExist = prev.some((item) => item.name === "You (Demo User)");
              if (userExist) return prev;
              
              const updated = [
                ...prev,
                { rank: 6, name: "You (Demo User)", points: 3600, solved: 12, country: "💻", avatar: "Y" }
              ];
              // Sort by points descending
              return updated
                .sort((a, b) => b.points - a.points)
                .map((item, idx) => ({ ...item, rank: idx + 1 }));
            });
          }
        }, 250);
      }, 1200);
    }, 1000);
  };

  const resetSimulation = () => {
    setSubmissionStatus("idle");
    setTestCaseProgress(0);
    setSubmissionPoints(0);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Dynamic Ambient Background Elements */}
      <div style={{
        position: "absolute",
        top: "-10%",
        left: "15%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0
      }} />
      <div style={{
        position: "absolute",
        top: "40%",
        right: "10%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0
      }} />

      {/* Global Navbar Header */}
      <header className="glass-panel" style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        height: "76px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 2rem",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
      }}>
        {/* Brand Logo & Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ position: "relative", width: "40px", height: "40px" }}>
            <Image src="/logo.svg" alt="JudgeFlow Logo" fill style={{ objectFit: "contain" }} />
          </div>
          <span style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.5px" }}>
            Judge<span className="gradient-text">Flow</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          <a href="#contests" style={{ fontSize: "0.95rem", color: "#94A3B8", fontWeight: 500, transition: "color 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>Contests</a>
          <a href="#editor-showcase" style={{ fontSize: "0.95rem", color: "#94A3B8", fontWeight: 500, transition: "color 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>Workspace IDE</a>
          <a href="#leaderboard" style={{ fontSize: "0.95rem", color: "#94A3B8", fontWeight: 500, transition: "color 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>Leaderboard</a>
          <a href="#features" style={{ fontSize: "0.95rem", color: "#94A3B8", fontWeight: 500, transition: "color 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>Features</a>
        </nav>

        {/* Action Button */}
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <button style={{
            background: "transparent",
            border: "none",
            color: "#94A3B8",
            fontSize: "0.95rem",
            fontWeight: 500,
            cursor: "pointer"
          }}>Sign In</button>
          <a href="#editor-showcase" className="gradient-border-btn" style={{
            padding: "0.5rem 1.25rem",
            fontSize: "0.9rem",
            textDecoration: "none"
          }}>
            Launch JudgeFlow
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, zIndex: 10 }}>
        
        {/* HERO SECTION */}
        <section style={{
          padding: "5rem 2rem 4rem",
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center"
        }}>
          <div className="glass-card" style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.5rem 1rem",
            gap: "0.5rem",
            borderRadius: "9999px",
            marginBottom: "1.5rem",
            fontSize: "0.85rem",
            color: "#60A5FA"
          }}>
            <span style={{
              width: "8px",
              height: "8px",
              background: "#10B981",
              borderRadius: "50%",
              boxShadow: "0 0 10px #10B981"
            }} />
            JudgeFlow v1.0 Production Platform Live
          </div>
          
          <h1 style={{
            fontSize: "4rem",
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: "-1.5px",
            marginBottom: "1.5rem",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto"
          }}>
            A Modern Online Coding Contest &amp; <span className="gradient-text">Programming Judge</span> Platform
          </h1>
          
          <p style={{
            fontSize: "1.25rem",
            color: "#94A3B8",
            maxWidth: "750px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.6
          }}>
            A scalable online programming contest platform where users can participate in coding contests, submit solutions, view real-time leaderboards, and compete in algorithmic challenges.
          </p>

          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}>
            <a href="#editor-showcase" className="gradient-border-btn" style={{
              padding: "0.85rem 2.25rem",
              fontSize: "1.05rem"
            }}>
              Try the Sandbox Editor
            </a>
            <a href="#contests" style={{
              padding: "0.85rem 2.25rem",
              fontSize: "1.05rem",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "0.75rem",
              color: "#FFF",
              transition: "background 0.2s"
            }} onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"} onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"}>
              Explore Contests
            </a>
          </div>
        </section>

        {/* PLATFORM STATISTICS BAR */}
        <section style={{
          background: "rgba(15, 23, 42, 0.4)",
          borderTop: "1px solid rgba(255, 255, 255, 0.04)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
          padding: "2.5rem 2rem",
          marginBottom: "4rem"
        }}>
          <div style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2rem",
            textAlign: "center"
          }}>
            <div>
              <div className="gradient-text" style={{ fontSize: "2.25rem", fontWeight: 800 }}>&lt; 50ms</div>
              <div style={{ fontSize: "0.9rem", color: "#64748B", marginTop: "0.25rem", textTransform: "uppercase", letterSpacing: "1px" }}>Execution Latency</div>
            </div>
            <div>
              <div style={{ fontSize: "2.25rem", fontWeight: 800, color: "#F59E0B" }}>1,000,000+</div>
              <div style={{ fontSize: "0.9rem", color: "#64748B", marginTop: "0.25rem", textTransform: "uppercase", letterSpacing: "1px" }}>Submissions Evaluated</div>
            </div>
            <div>
              <div style={{ fontSize: "2.25rem", fontWeight: 800, color: "#10B981" }}>99.99%</div>
              <div style={{ fontSize: "0.9rem", color: "#64748B", marginTop: "0.25rem", textTransform: "uppercase", letterSpacing: "1px" }}>Sandbox Uptime</div>
            </div>
            <div>
              <div style={{ fontSize: "2.25rem", fontWeight: 800, color: "#3B82F6" }}>500+</div>
              <div style={{ fontSize: "0.9rem", color: "#64748B", marginTop: "0.25rem", textTransform: "uppercase", letterSpacing: "1px" }}>Contests Orchestrated</div>
            </div>
          </div>
        </section>

        {/* CODE EDITOR & JUDGE SIMULATOR SHOWCASE */}
        <section id="editor-showcase" style={{
          padding: "2rem 2rem 5rem",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "2.25rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Evaluate Code in <span className="gradient-text">Real-Time</span>
            </h2>
            <p style={{ color: "#94A3B8" }}>
              Experience the fast, distributed programming judge mechanism that drives the JudgeFlow engine.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: "2rem",
            alignItems: "stretch"
          }}>
            {/* Left Side: Code Editor Workspace */}
            <div className="glass-card" style={{
              display: "flex",
              flexDirection: "column",
              borderRadius: "12px",
              overflow: "hidden"
            }}>
              {/* Editor Header / Tabs */}
              <div style={{
                background: "#0B0F19",
                padding: "0.75rem 1.25rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <span style={{ width: "12px", height: "12px", background: "#EF4444", borderRadius: "50%" }} />
                  <span style={{ width: "12px", height: "12px", background: "#F59E0B", borderRadius: "50%" }} />
                  <span style={{ width: "12px", height: "12px", background: "#10B981", borderRadius: "50%" }} />
                  <span style={{ marginLeft: "1rem", color: "#64748B", fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>workspace/challenge_one_sum.py</span>
                </div>
                {/* Language Select */}
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {(["python", "typescript", "cpp", "rust"] as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLanguageChange(lang)}
                      style={{
                        background: selectedLanguage === lang ? "rgba(59, 130, 246, 0.2)" : "transparent",
                        border: "1px solid " + (selectedLanguage === lang ? "rgba(59, 130, 246, 0.4)" : "rgba(255, 255, 255, 0.05)"),
                        color: selectedLanguage === lang ? "#60A5FA" : "#64748B",
                        fontSize: "0.75rem",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: 600,
                        textTransform: "uppercase"
                      }}
                    >
                      {lang === "cpp" ? "C++" : lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Editor Textarea Area */}
              <div style={{ position: "relative", flex: 1, minHeight: "280px" }}>
                <textarea
                  value={editorCode}
                  onChange={(e) => setEditorCode(e.target.value)}
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "280px",
                    background: "#080D1A",
                    color: "#CBD5E1",
                    border: "none",
                    outline: "none",
                    padding: "1.25rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                    resize: "none"
                  }}
                  disabled={submissionStatus !== "idle"}
                />
              </div>

              {/* Editor Controls Footer */}
              <div style={{
                background: "#0B0F19",
                padding: "0.75rem 1.25rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                <span style={{ fontSize: "0.8rem", color: "#64748B" }}>
                  Status: <strong style={{ color: "#94A3B8" }}>Ready</strong>
                </span>
                
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  {submissionStatus !== "idle" && (
                    <button
                      onClick={resetSimulation}
                      style={{
                        padding: "0.5rem 1rem",
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.2)",
                        color: "#EF4444",
                        borderRadius: "6px",
                        fontSize: "0.85rem",
                        cursor: "pointer"
                      }}
                    >
                      Reset
                    </button>
                  )}
                  
                  <button
                    onClick={runJudgeSimulation}
                    disabled={submissionStatus !== "idle"}
                    style={{
                      padding: "0.5rem 1.5rem",
                      background: submissionStatus === "idle" ? "var(--accent-gradient)" : "#1E293B",
                      border: "none",
                      color: submissionStatus === "idle" ? "white" : "#64748B",
                      borderRadius: "6px",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      cursor: submissionStatus === "idle" ? "pointer" : "not-allowed",
                      transition: "transform 0.1s"
                    }}
                  >
                    {submissionStatus === "idle" ? "Run Judge Engine" : "Executing..."}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side: Running Execution Log / Results */}
            <div className="glass-card" style={{
              padding: "1.5rem",
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}>
              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span>📦</span> Sandbox Execution Log
                </h3>

                {/* Simulated Steps */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
                  
                  {/* Step 1: Queue */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: submissionStatus === "idle" ? "#475569" : "#FFF" }}>
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: submissionStatus === "idle" ? "#334155" : (submissionStatus === "queued" ? "#F59E0B" : "#10B981"),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.65rem",
                      color: "#FFF"
                    }}>
                      {submissionStatus === "idle" ? "1" : (submissionStatus === "queued" ? "⏳" : "✓")}
                    </div>
                    <div>
                      <div>Queue Submission</div>
                      {submissionStatus === "queued" && <div style={{ color: "#F59E0B", fontSize: "0.75rem" }}>Placing code in Redis priority-queue...</div>}
                    </div>
                  </div>

                  {/* Step 2: Compile */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: (submissionStatus === "idle" || submissionStatus === "queued") ? "#475569" : "#FFF" }}>
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: (submissionStatus === "idle" || submissionStatus === "queued") ? "#334155" : (submissionStatus === "compiling" ? "#3B82F6" : "#10B981"),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.65rem",
                      color: "#FFF"
                    }}>
                      {(submissionStatus === "idle" || submissionStatus === "queued") ? "2" : (submissionStatus === "compiling" ? "⚙" : "✓")}
                    </div>
                    <div>
                      <div>Compile Sandbox</div>
                      {submissionStatus === "compiling" && <div style={{ color: "#60A5FA", fontSize: "0.75rem" }}>Bundling and compiling source files...</div>}
                    </div>
                  </div>

                  {/* Step 3: Run Tests */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: (submissionStatus === "idle" || submissionStatus === "queued" || submissionStatus === "compiling") ? "#475569" : "#FFF" }}>
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: (submissionStatus === "idle" || submissionStatus === "queued" || submissionStatus === "compiling") ? "#334155" : (submissionStatus === "running" ? "#8B5CF6" : "#10B981"),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.65rem",
                      color: "#FFF"
                    }}>
                      {(submissionStatus === "idle" || submissionStatus === "queued" || submissionStatus === "compiling") ? "3" : (submissionStatus === "running" ? "🏃" : "✓")}
                    </div>
                    <div>
                      <div>Evaluate Algorithmic Constraints</div>
                      {submissionStatus === "running" && (
                        <div style={{ color: "#A78BFA", fontSize: "0.75rem" }}>
                          Running Test Cases: {testCaseProgress}/10 completed...
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* Status Display Panel */}
              <div style={{
                background: "#080D1A",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                padding: "1rem",
                borderRadius: "8px",
                marginTop: "1.5rem",
                textAlign: "center"
              }}>
                {submissionStatus === "idle" && (
                  <div style={{ color: "#64748B", fontSize: "0.9rem" }}>
                    Click <strong style={{ color: "#FFF" }}>"Run Judge Engine"</strong> to launch simulation.
                  </div>
                )}
                
                {(submissionStatus === "queued" || submissionStatus === "compiling" || submissionStatus === "running") && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#F59E0B", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Judging in Progress
                    </span>
                    <div style={{ width: "100%", height: "4px", background: "rgba(255, 255, 255, 0.05)", borderRadius: "2px", overflow: "hidden" }}>
                      <div style={{
                        width: submissionStatus === "queued" ? "15%" : (submissionStatus === "compiling" ? "40%" : `${40 + testCaseProgress * 6}%`),
                        height: "100%",
                        background: "var(--accent-gradient)",
                        transition: "width 0.2s"
                      }} />
                    </div>
                  </div>
                )}

                {submissionStatus === "accepted" && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
                    <span style={{ fontSize: "1.25rem", fontWeight: 900, color: "#10B981", textTransform: "uppercase", letterSpacing: "1.5px" }}>
                      ✓ Accepted
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "#94A3B8" }}>
                      All tests passed! Time: <strong>14ms</strong> | Memory: <strong>4.8 MB</strong>
                    </span>
                    <span style={{ fontSize: "0.9rem", color: "#F59E0B", fontWeight: 700, marginTop: "0.25rem" }}>
                      Score: +{submissionPoints} Points
                    </span>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* CONTESTS LISTING SECTION */}
        <section id="contests" style={{
          padding: "4rem 2rem 2rem",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2rem"
          }}>
            <div>
              <h2 style={{ fontSize: "2.25rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                Active &amp; Upcoming <span className="gradient-text">Coding Contests</span>
              </h2>
              <p style={{ color: "#94A3B8" }}>
                Participate in structured programming battles and gain rating points.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="glass-card" style={{ display: "flex", padding: "0.25rem", borderRadius: "8px" }}>
              <button
                onClick={() => setActiveTab("active")}
                style={{
                  background: activeTab === "active" ? "#1E293B" : "transparent",
                  color: activeTab === "active" ? "#FFF" : "#64748B",
                  border: "none",
                  padding: "0.5rem 1rem",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Active
              </button>
              <button
                onClick={() => setActiveTab("upcoming")}
                style={{
                  background: activeTab === "upcoming" ? "#1E293B" : "transparent",
                  color: activeTab === "upcoming" ? "#FFF" : "#64748B",
                  border: "none",
                  padding: "0.5rem 1rem",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Upcoming
              </button>
              <button
                onClick={() => setActiveTab("finished")}
                style={{
                  background: activeTab === "finished" ? "#1E293B" : "transparent",
                  color: activeTab === "finished" ? "#FFF" : "#64748B",
                  border: "none",
                  padding: "0.5rem 1rem",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Finished
              </button>
            </div>
          </div>

          {/* Contest Cards Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "1.5rem" }}>
            
            {activeTab === "active" && (
              <>
                {/* Active Contest 1 */}
                <div className="glass-card" style={{ padding: "1.5rem", position: "relative" }}>
                  <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(16, 185, 129, 0.15)", color: "#10B981", fontSize: "0.75rem", padding: "0.25rem 0.5rem", borderRadius: "4px", fontWeight: 700, textTransform: "uppercase" }}>
                    Live Now
                  </div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem", paddingRight: "5rem" }}>JudgeFlow Sprint Round #04</h3>
                  <p style={{ fontSize: "0.9rem", color: "#64748B", marginBottom: "1.25rem" }}>Short algorithmic challenges focusing on dynamic programming and data structure traversal optimization.</p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#94A3B8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: "1rem" }}>
                    <span>Duration: <strong>2 Hours</strong></span>
                    <span>Participants: <strong>410 Competitors</strong></span>
                  </div>
                  <button className="gradient-border-btn" style={{ width: "100%", marginTop: "1.25rem", padding: "0.6rem 0", fontSize: "0.9rem" }}>
                    Enter Contest Room
                  </button>
                </div>

                {/* Active Contest 2 */}
                <div className="glass-card" style={{ padding: "1.5rem", position: "relative" }}>
                  <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(16, 185, 129, 0.15)", color: "#10B981", fontSize: "0.75rem", padding: "0.25rem 0.5rem", borderRadius: "4px", fontWeight: 700, textTransform: "uppercase" }}>
                    Live Now
                  </div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem", paddingRight: "5rem" }}>Prisma Query Masters</h3>
                  <p style={{ fontSize: "0.9rem", color: "#64748B", marginBottom: "1.25rem" }}>Advanced database modeling and schema traversal challenge. Focus on PostgreSQL indexing efficiency.</p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#94A3B8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: "1rem" }}>
                    <span>Duration: <strong>3 Hours</strong></span>
                    <span>Participants: <strong>189 Competitors</strong></span>
                  </div>
                  <button className="gradient-border-btn" style={{ width: "100%", marginTop: "1.25rem", padding: "0.6rem 0", fontSize: "0.9rem" }}>
                    Enter Contest Room
                  </button>
                </div>
              </>
            )}

            {activeTab === "upcoming" && (
              <>
                {/* Upcoming Contest 1 */}
                <div className="glass-card" style={{ padding: "1.5rem", opacity: 0.9 }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>JudgeFlow Global Cup 2026</h3>
                  <p style={{ fontSize: "0.9rem", color: "#64748B", marginBottom: "1.25rem" }}>Our flagship online coding competition. Features heavy prizes and developer badge achievements.</p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#94A3B8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: "1rem" }}>
                    <span style={{ color: "#3B82F6" }}>Starts: <strong>In 2 Days</strong></span>
                    <span>Prize Pool: <strong>$5,000 USD</strong></span>
                  </div>
                  <button style={{ width: "100%", marginTop: "1.25rem", padding: "0.6rem 0", fontSize: "0.9rem", background: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.08)", color: "#FFF", borderRadius: "6px", cursor: "pointer" }}>
                    Register Free
                  </button>
                </div>
              </>
            )}

            {activeTab === "finished" && (
              <>
                {/* Finished Contest 1 */}
                <div className="glass-card" style={{ padding: "1.5rem", opacity: 0.7 }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>Inception Warmup Round</h3>
                  <p style={{ fontSize: "0.9rem", color: "#64748B", marginBottom: "1.25rem" }}>First introductory contest demonstrating the platform submission flow and code editor configurations.</p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#94A3B8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", paddingTop: "1rem" }}>
                    <span>Ended: <strong>June 15, 2026</strong></span>
                    <span>Top Winner: <strong>AlgoMaster</strong></span>
                  </div>
                  <button style={{ width: "100%", marginTop: "1.25rem", padding: "0.6rem 0", fontSize: "0.9rem", background: "transparent", border: "1px solid rgba(255, 255, 255, 0.05)", color: "#94A3B8", borderRadius: "6px", cursor: "pointer" }}>
                    View Archive &amp; Tasks
                  </button>
                </div>
              </>
            )}

          </div>
        </section>

        {/* REAL-TIME LEADERBOARD SECTION */}
        <section id="leaderboard" style={{
          padding: "4rem 2rem",
          maxWidth: "900px",
          margin: "0 auto"
        }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "2.25rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Global <span className="gradient-text">Leaderboard</span> Standings
            </h2>
            <p style={{ color: "#94A3B8" }}>
              Dynamic standings calculated live by Redis sorted sets. Try running the judge simulator above to rank up!
            </p>
          </div>

          <div className="glass-card" style={{ padding: "1rem", overflow: "hidden", borderRadius: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)", color: "#64748B", fontSize: "0.85rem" }}>
                  <th style={{ padding: "1rem" }}>Rank</th>
                  <th style={{ padding: "1rem" }}>Competitor</th>
                  <th style={{ padding: "1rem" }}>Problems Solved</th>
                  <th style={{ padding: "1rem", textAlign: "right" }}>Rating / Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((user) => (
                  <tr
                    key={user.name}
                    style={{
                      borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
                      fontSize: "0.95rem",
                      background: user.name.includes("You") ? "rgba(59, 130, 246, 0.1)" : "transparent",
                      color: user.name.includes("You") ? "#60A5FA" : "inherit"
                    }}
                  >
                    <td style={{ padding: "1rem", fontWeight: 700 }}>
                      {user.rank === 1 ? "🥇 1" : user.rank === 2 ? "🥈 2" : user.rank === 3 ? "🥉 3" : user.rank}
                    </td>
                    <td style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        background: user.name.includes("You") ? "var(--accent-gradient)" : "rgba(255, 255, 255, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "#FFF"
                      }}>
                        {user.avatar}
                      </div>
                      <span>{user.name} {user.country}</span>
                    </td>
                    <td style={{ padding: "1rem" }}>{user.solved} / 15</td>
                    <td style={{ padding: "1rem", textAlign: "right", fontWeight: 700 }}>{user.points} pts</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CORE PLATFORM FEATURES */}
        <section id="features" style={{
          padding: "4rem 2rem 5rem",
          maxWidth: "1200px",
          margin: "0 auto",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)"
        }}>
          <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
            <h2 style={{ fontSize: "2.25rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Designed for <span className="gradient-text">Scalability</span> &amp; Precision
            </h2>
            <p style={{ color: "#94A3B8" }}>
              A robust architecture designed to run untrusted code at extreme scale.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem"
          }}>
            {/* Feature 1 */}
            <div className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>⚡</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>Low-Latency Judge Queue</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Uses Redis-backed priority queues to process code solutions sequentially, providing sub-50ms roundtrip execution feedback to contest participants.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔒</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>Isolated Code Sandboxing</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Runs client code within micro-virtualized secure sandboxes, restricting execution time, system memory allocation, filesystem interactions, and raw network sockets.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>📊</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>Real-Time Leaderboard</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Updates contest ranks instantly when solutions are evaluated, leveraging Redis sorted sets (ZSET) to query, sort, and paginate rankings in O(log N) complexity.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🛠</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>Monorepo Architecture</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Orchestrated with Turborepo, allowing shared TypeScript models and UI components to be modularly imported by the Express API backend and Next.js frontend.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🐳</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>Production Containerization</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Shipped with multi-stage Docker builds and compose setups for rapid local bootstrapping and cloud native orchestration (Kubernetes compatible).
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass-card" style={{ padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🤖</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>Dynamic Mock Datasets</h3>
              <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Easily pre-populated with standard user profiles, challenge categories, test suites, and contest mappings via Prisma and Postgres seeds.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* GLOBAL FOOTER */}
      <footer className="glass-panel" style={{
        padding: "3rem 2rem",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        marginTop: "auto"
      }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "1.2rem", fontWeight: 800 }}>Judge<span className="gradient-text">Flow</span></span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "#64748B", maxWidth: "400px" }}>
              A Modern Online Coding Contest &amp; Programming Judge Platform. Built for developers, educators, and scaling algorithmic challenges.
            </p>
          </div>

          <div style={{ display: "flex", gap: "2.5rem", fontSize: "0.85rem" }}>
            <div>
              <h4 style={{ color: "#FFF", fontWeight: 600, marginBottom: "0.75rem" }}>Repository</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: "#64748B" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#64748B"}>GitHub</a></li>
                <li><a href="#" style={{ color: "#64748B" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#64748B"}>License</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: "#FFF", fontWeight: 600, marginBottom: "0.75rem" }}>Community</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <li><a href="#" style={{ color: "#64748B" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#64748B"}>Discord</a></li>
                <li><a href="#" style={{ color: "#64748B" }} onMouseEnter={(e) => e.currentTarget.style.color = "#FFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#64748B"}>Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{
          maxWidth: "1200px",
          margin: "2rem auto 0",
          borderTop: "1px solid rgba(255, 255, 255, 0.04)",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.8rem",
          color: "#475569"
        }}>
          <span>&copy; {new Date().getFullYear()} JudgeFlow. All rights reserved.</span>
          <span>A modern engineering project.</span>
        </div>
      </footer>
    </div>
  );
}
