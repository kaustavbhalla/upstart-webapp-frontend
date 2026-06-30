"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const steps = [
  { num: "01", title: "Executive Summary", completed: true },
  { num: "02", title: "Market Sizing", desc: "TAM, SAM, SOM analysis", active: true },
  { num: "03", title: "Competitor Matrix", completed: false },
  { num: "04", title: "Financial Projections", completed: false },
  { num: "05", title: "Risk Assessment", completed: false },
];

const chatMessages = [
  { role: "mentor" as const, text: "To calculate your TAM, start by identifying the total number of potential customers in your target demographic, then multiply by the average annual revenue per user (ARPU). Do you have a specific demographic in mind?" },
  { role: "user" as const, text: "We are targeting mid-sized B2B SaaS companies in North America." },
  { role: "mentor" as const, text: "Excellent. Based on recent industry reports, there are approximately 45,000 mid-sized B2B SaaS companies in NA. If your ARPU is $12,000, your TAM would be roughly $540M. Should we move on to defining the SAM?" },
];

export default function WorkspacePage() {
  const [chatInput, setChatInput] = useState("");

  return (
    <div className="flex flex-col min-h-screen page-enter">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-surface-high">
        <div className="h-full bg-foreground w-1/4 transition-all duration-500" />
      </div>

      <Navbar activePage="/workspace" showCta={false} />

      {/* Main Grid */}
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-4 md:px-16 py-16 grid grid-cols-12 gap-6">
        {/* Left: Checklist */}
        <FadeIn animation="fade-in-left" delay={0} className="col-span-12 md:col-span-3 flex flex-col gap-8 md:border-r border-border md:pr-6">
          <h2 className="label-mono text-secondary">Project Steps</h2>
          <nav className="flex flex-col gap-4">
            {steps.map((s) => (
              <div
                key={s.num}
                className={`flex items-start gap-4 transition-all duration-300 ${s.active ? "text-primary bg-surface-low p-3 -ml-3 border border-border" : s.completed ? "text-secondary" : "text-secondary opacity-60"}`}
              >
                <span className={`font-mono text-xs pt-1 ${s.active ? "text-forest" : ""}`}>{s.num}</span>
                <div>
                  <p className={s.completed ? "line-through decoration-1" : s.active ? "font-bold" : ""}>{s.title}</p>
                  {s.desc && <p className="text-sm text-secondary mt-1">{s.desc}</p>}
                </div>
              </div>
            ))}
          </nav>
        </FadeIn>

        {/* Center: Work Area */}
        <FadeIn animation="fade-in-up" delay={200} className="col-span-12 md:col-span-6 flex flex-col gap-8 px-0 md:px-6">
          <header>
            <div className="label-mono text-secondary mb-4">Step 02</div>
            <h1 className="heading-section text-primary mb-6">Market Sizing &amp; TAM/SAM/SOM</h1>
            <p className="body-lead text-secondary">
              Define the market opportunity by identifying the Total Addressable Market (TAM), Serviceable Available Market (SAM), and Serviceable Obtainable Market (SOM). Ensure all assumptions are backed by credible data sources.
            </p>
          </header>

          <div className="flex flex-col gap-4">
            <label className="label-mono text-secondary">Analysis Draft</label>
            <textarea
              className="w-full h-64 bg-transparent border border-border p-4 font-body text-base focus:border-forest focus:ring-1 focus:ring-forest outline-none resize-y transition-colors"
              placeholder="Draft your analysis..."
            />
          </div>

          <div className="flex flex-col gap-4">
            <label className="label-mono text-secondary">Supporting Documents</label>
            <div className="w-full border border-dashed border-border p-8 flex flex-col items-center justify-center text-secondary hover:bg-surface-low transition-colors cursor-pointer group">
              <span className="material-symbols-outlined mb-2 group-hover:text-forest transition-colors">cloud_upload</span>
              <p className="font-body text-base group-hover:text-primary transition-colors">
                Drop files to upload or <span className="underline underline-offset-4 text-forest">browse</span>
              </p>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button className="bg-forest text-on-primary px-8 py-3 hover:bg-primary transition-colors font-body text-base">
              Save Progress
            </button>
          </div>
        </FadeIn>

        {/* Right: AI Mentor */}
        <FadeIn animation="fade-in-right" delay={400} className="col-span-12 md:col-span-3 flex flex-col md:border-l border-border md:pl-6 h-[calc(100vh-160px)]">
          <header className="mb-6 flex flex-col gap-1 pb-4 border-b border-border">
            <h3 className="font-body text-lg text-primary">AI Mentor</h3>
            <span className="label-mono text-secondary">Strategic Intelligence</span>
          </header>

          <div className="flex-grow flex flex-col gap-6 overflow-y-auto mb-4 pb-4">
            {chatMessages.map((msg, i) => (
              <FadeIn
                key={i}
                animation={msg.role === "mentor" ? "fade-in-left" : "fade-in-right"}
                delay={i * 150}
              >
                <div className={`flex flex-col gap-2 ${msg.role === "user" ? "items-end" : ""}`}>
                  <span className={`font-mono text-xs ${msg.role === "mentor" ? "text-forest" : "text-secondary"}`}>
                    {msg.role === "mentor" ? "Mentor" : "You"}
                  </span>
                  <p className={`p-4 text-sm leading-relaxed border border-border transition-colors duration-300 ${msg.role === "mentor" ? "bg-surface-low hover:bg-surface" : "bg-surface-variant text-right hover:bg-surface-high"}`}>
                    {msg.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {["Give me a hint", "Review my work", "Explain this"].map((t) => (
                <button key={t} className="text-xs font-mono border border-border px-3 py-1 text-secondary hover:text-forest hover:border-forest transition-all duration-200 hover-lift">{t}</button>
              ))}
            </div>
            <div className="relative">
              <input
                className="w-full bg-transparent border border-border p-3 pr-10 font-body text-sm focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors"
                placeholder="Ask a question..."
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-forest transition-colors">
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
