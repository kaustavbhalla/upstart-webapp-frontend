import Link from "next/link";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const objectives = [
  { num: "01.1", title: "Market Data Ingestion Pipeline", desc: "Develop a highly efficient pipeline capable of processing simulated tick-level market data in real-time without latency bottlenecks." },
  { num: "01.2", title: "Strategy Execution Engine", desc: "Build a modular engine that can execute predefined trading strategies based on incoming data signals, managing simulated orders and positions." },
  { num: "01.3", title: "Risk Management Module", desc: "Implement strict risk controls within the simulation to monitor exposure, calculate drawdowns, and enforce predefined trading limits automatically." },
];

const outcomes = [
  { icon: "memory", title: "Concurrency & Low-Latency", desc: "Mastering multithreading and efficient memory management techniques essential for high-performance financial systems." },
  { icon: "analytics", title: "Time-Series Analysis", desc: "Applying advanced statistical methods to analyze and interpret tick data for strategy development." },
  { icon: "architecture", title: "System Architecture", desc: "Designing scalable, event-driven architectures that mirror production trading environments." },
  { icon: "shield", title: "Algorithmic Risk Control", desc: "Implementing fail-safes and robust error handling to prevent catastrophic trading anomalies." },
];

const prerequisites = [
  "Proficiency in C++ or Rust",
  "Understanding of Market Microstructure",
  "Basic Statistical Modeling",
];

const deliverables = [
  { icon: "description", text: "Simulation Engine Source Code" },
  { icon: "bar_chart", text: "Performance Analysis Report (PDF)" },
];

export default function ProjectDetailPage() {
  return (
    <div className="flex flex-col min-h-screen page-enter">
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-4 md:px-16 py-16 md:py-32">
        {/* Back */}
        <FadeIn animation="fade-in-left">
          <Link className="inline-flex items-center space-x-2 text-secondary hover:text-primary transition-colors mb-12" href="/projects">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_back</span>
            <span className="label-mono">Back to Projects</span>
          </Link>
        </FadeIn>

        {/* Hero */}
        <header className="mb-24 md:mb-32">
          <FadeIn animation="fade-in-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-border pb-12">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-4 mb-6 font-mono text-xs uppercase text-secondary">
                  <span className="px-2 py-1 border border-border">Financial Technology</span>
                  <span className="flex items-center">
                    <span className="material-symbols-outlined text-[16px] mr-1">signal_cellular_alt</span> Advanced
                  </span>
                </div>
                <h1 className="heading-hero text-primary mb-6">
                  Architecting a High-Frequency Trading Algorithm Simulation
                </h1>
                <p className="body-lead text-secondary max-w-2xl">
                  Design and implement a robust simulation environment to test algorithmic trading strategies under simulated market volatility.
                </p>
              </div>
            </div>
          </FadeIn>
        </header>

        {/* Two Column */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main */}
          <div className="md:col-span-8 space-y-24">
            {/* Objectives */}
            <section>
              <FadeIn animation="fade-in-left">
                <div className="flex items-center gap-4 mb-8">
                  <span className="label-mono text-secondary">01</span>
                  <h2 className="heading-section text-primary">Project Objectives</h2>
                </div>
              </FadeIn>
              <FadeIn animation="fade-in-up" delay={100}>
                <div className="border border-border p-8 bg-surface-lowest">
                  <ul className="space-y-8">
                    {objectives.map((o, i) => (
                      <li key={o.num} className={`flex gap-6 ${i > 0 ? "pt-8 border-t border-border" : ""}`}>
                        <span className="font-mono text-xs text-meta mt-1">{o.num}</span>
                        <div>
                          <h3 className="font-body text-lg font-semibold mb-2">{o.title}</h3>
                          <p className="text-secondary">{o.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </section>

            {/* Learning Outcomes */}
            <section>
              <FadeIn animation="fade-in-left">
                <div className="flex items-center gap-4 mb-8">
                  <span className="label-mono text-secondary">02</span>
                  <h2 className="heading-section text-primary">Learning Outcomes</h2>
                </div>
              </FadeIn>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children">
                {outcomes.map((o, i) => (
                  <FadeIn key={o.title} animation="fade-in-up" delay={i * 100}>
                    <div className="border border-border p-6 bg-surface-lowest flex flex-col items-start hover:border-forest transition-colors duration-300 hover-lift">
                      <span className="material-symbols-outlined text-forest mb-4">{o.icon}</span>
                      <h4 className="font-body font-semibold mb-2">{o.title}</h4>
                      <p className="text-sm text-secondary">{o.desc}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>

            {/* Image */}
            <FadeIn animation="scale-in">
              <div className="h-64 w-full relative border border-border overflow-hidden">
                <img className="object-cover w-full h-full opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_GsNXk-8sjDxKuxi4T1dWhwN76xgbtrPvGTCq1vTG-crufuAhKLpggwcvZyCQF_040m4N064HkwO8ahx3HrjNqCk9BWlrOTRouu-ffKgzYlro9DmOhU0yMJ38FbKGWr9Bk4Lh2T3T_13R2phphl4Mqc5Y-6ip2L5pcKOoikTt4IhkiKyftHEbwq30spc01iSt8a6_vIu7MSHTdxND2r_-oyzoSgxDTBfY1GcObflg46shvu5K-kVRJl3dD3_7PFVvgMk2ruGBFyA" alt="" />
              </div>
            </FadeIn>
          </div>

          {/* Side */}
          <FadeIn animation="fade-in-right" delay={200} className="md:col-span-4 space-y-8">
            <div className="border border-border p-8 bg-surface-lowest sticky top-8">
              <Link
                href="/workspace"
                className="w-full bg-forest text-text-dark font-mono text-xs uppercase py-4 hover:bg-primary-container transition-colors duration-200 mb-6 flex justify-center items-center gap-2"
              >
                Start Project <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <div className="space-y-6">
                <div>
                  <span className="block label-mono text-secondary mb-1">Estimated Time</span>
                  <span className="font-body text-primary font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-meta">schedule</span> 45 - 60 Hours
                  </span>
                </div>
                <hr className="border-border" />
                <div>
                  <span className="block label-mono text-secondary mb-3">Prerequisites</span>
                  <ul className="space-y-2">
                    {prerequisites.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-secondary">
                        <span className="material-symbols-outlined text-forest text-[16px]">check_circle</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <hr className="border-border" />
                <div>
                  <span className="block label-mono text-secondary mb-3">Deliverables</span>
                  <ul className="space-y-2">
                    {deliverables.map((d) => (
                      <li key={d.text} className="flex items-start gap-2 text-sm text-secondary">
                        <span className="material-symbols-outlined text-meta text-[16px] mt-0.5">{d.icon}</span>
                        <span>{d.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </main>

      <Footer />
    </div>
  );
}
