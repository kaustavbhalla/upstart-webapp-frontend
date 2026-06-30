import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const projects = [
  { industry: "Consulting", difficulty: "Intermediate", title: "Market Entry Strategy for FinTech Startup", desc: "Develop a comprehensive go-to-market plan for a new digital wallet entering the highly competitive Southeast Asian market.", time: "18 Hours" },
  { industry: "Finance", difficulty: "Advanced", title: "LBO Model Construction & Analysis", desc: "Build a full Leveraged Buyout model from scratch for a mid-market manufacturing firm to determine viable purchase price and IRR.", time: "24 Hours" },
  { industry: "Technology", difficulty: "Beginner", title: "Product Requirements Document (PRD) Draft", desc: "Write a clear, concise PRD for a new scheduling feature within an existing B2B SaaS platform.", time: "8 Hours" },
  { industry: "Consulting", difficulty: "Advanced", title: "Organizational Restructuring Proposal", desc: "Design a new org chart and change management strategy following the merger of two regional healthcare providers.", time: "30 Hours" },
  { industry: "Finance", difficulty: "Intermediate", title: "Discounted Cash Flow (DCF) Valuation", desc: "Perform a rigorous DCF analysis on a publicly traded retail company to assess its intrinsic value against current market price.", time: "15 Hours" },
  { industry: "Operations", difficulty: "Beginner", title: "Supply Chain Process Mapping", desc: "Map the current state supply chain for an e-commerce brand to identify bottlenecks and propose efficiency improvements.", time: "10 Hours" },
];

function getDifficultyColor(d: string) {
  if (d === "Beginner") return "bg-surface text-on-surface-variant";
  if (d === "Intermediate") return "bg-surface-high text-on-surface-variant";
  return "bg-error-container text-on-error-container";
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen page-enter">
      <Navbar activePage="/projects" />

      <main className="flex-grow w-full max-w-[1200px] mx-auto px-4 md:px-16 py-12 md:py-24">
        <FadeIn animation="fade-in-up">
          <div className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end gap-8">
            <div className="max-w-2xl">
              <h1 className="heading-hero text-foreground mb-4">Project Library</h1>
              <p className="body-lead text-secondary">
                Browse real-world professional projects designed to accelerate your career trajectory. Filter by domain and difficulty to find your next milestone.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <select className="appearance-none bg-transparent border border-border py-2 pl-4 pr-10 label-mono text-foreground focus:outline-none focus:border-forest cursor-pointer">
                <option value="">Industry</option>
                <option value="consulting">Consulting</option>
                <option value="finance">Finance</option>
                <option value="tech">Technology</option>
              </select>
              <select className="appearance-none bg-transparent border border-border py-2 pl-4 pr-10 label-mono text-foreground focus:outline-none focus:border-forest cursor-pointer">
                <option value="">Difficulty</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6 stagger-children">
          {projects.map((p, i) => (
            <FadeIn key={p.title} animation="fade-in-up" delay={i * 80}>
              <Link
                href="/project-detail"
                className="border border-border bg-surface-lowest p-6 hover:border-outline-variant transition-colors group cursor-pointer flex flex-col h-full hover-lift"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="label-mono text-secondary">{p.industry}</span>
                  <span className={`font-mono text-xs px-2 py-1 ${getDifficultyColor(p.difficulty)}`}>{p.difficulty}</span>
                </div>
                <h2 className="heading-card text-foreground mb-4 group-hover:text-forest transition-colors line-clamp-2">{p.title}</h2>
                <p className="font-body text-base text-secondary mb-8 line-clamp-2 flex-grow">{p.desc}</p>
                <div className="border-t border-border pt-4 mt-auto flex justify-between items-center">
                  <div className="flex items-center text-secondary gap-2">
                    <span className="material-symbols-outlined text-base">schedule</span>
                    <span className="font-mono text-xs">{p.time}</span>
                  </div>
                  <span className="font-mono text-xs text-text-light underline group-hover:text-forest transition-colors">View Details</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
