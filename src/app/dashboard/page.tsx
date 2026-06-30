import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const navItems = [
  { label: "Overview", icon: "dashboard", href: "/dashboard" },
  { label: "AI Guide", icon: "psychology", href: "#" },
  { label: "Feedback", icon: "chat_bubble", href: "#" },
  { label: "Milestones", icon: "flag", href: "#" },
];

const activeProjects = [
  {
    tag: "Strategy",
    phase: "Phase 2: Data Gathering",
    title: "Market Sizing for Neobank Entry",
    desc: "Synthesizing competitor data to model total addressable market in Southeast Asia.",
    progress: 65,
  },
  {
    tag: "Finance",
    phase: "Phase 1: Structuring",
    title: "Equity Analysis Engine",
    desc: "Building a DCF model template for assessing mid-cap tech valuations.",
    progress: 20,
  },
];

const recommended = [
  {
    title: "M&A Synergy Modeling",
    desc: "Advanced financial modeling techniques for post-merger integration scenarios.",
    time: "Est. 12 Hours",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA364IoyTrmIzQMEEh8SXiTB8xnZJK1JMUC5ioI7J869N-XdDeVAc4a97Bgst8qzq-JLGJmILOadETx_eFtotrugLdKxRHCS-Bkc7qfeJkzhaNzwoo5kimf0CrifphIbsYMijZQTTBqw5dMH0dUEfADskAb6WAYTlOwparAFpNK1by5rLZSCrzL8QErhYF7xz5wxhoKDGMzStwKd4ec6lLiplJE7FMAj6qxD5t8HYrPtAiMNEYv43_soK6HgsZX6pmiOP1KNX4Z-vA",
  },
  {
    title: "Pricing Strategy Framework",
    desc: "Develop value-based pricing models for SaaS enterprise products.",
    time: "Est. 8 Hours",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9IUnFApzut6Z6PJrwtR9vxTmcOC8XTZcPqnPVERcYa7VuJnkLv2nId52zW_0PdVt1Z97x-Ie1fUnenP7QJKkllr72yej54OqK0a_nkoQB3vGtmOFJmlkQhiNwbxUonZihgSffAsIXbyhh5ydj2UeSuZdFSIubtitvlw3uj9MmqftzXhFyeMx8ih0BZ-Y22AEcd0pS3NUah_BWPWTFqDMMt_8acU1esKIuPvZhawr3OHeSe8dgeF9d4ziLGxsGjjRhh7P27maOkyw",
  },
  {
    title: "Operational Due Diligence",
    desc: "Identifying risks and optimization levers in supply chain operations.",
    time: "Est. 15 Hours",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrNjUXK8Lr-9AM3Em3mJe7e8dvgSFXl1uF73tENVb_S2SXFLLxERBSErYOWofFtFpAzZbrZ2vV2vmCQ5QtPaR4FXIAkLU1n3bcOsKVlif_3xdVbF4h9pMHnzXi5B7eU3TFrDIHbsZOsnHtft5p2XagUiFxqagaYWOY-yizSTKsj2nLTOHVVFeWX9BnqXHpCLxuGCAgbkJ-p9uKh7UxY5Jc4KwiquY7qIsHm1wZIZ9T8IGYuTBV1Yvhj749E8P6J7TI49aTIQsm3EA",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen overflow-x-hidden page-enter">
      <Sidebar
        navItems={navItems}
        activeHref="/dashboard"
        user={{
          name: "Julian S.",
          track: "Consulting Track",
          avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZ1t2JruWgkSPvqeM617dA3MgHSWafOEX3n6puA1Y_ADQn5L8mNzbNTCQVOHop3DQikNRRrZmZSRA6ID4ZC75YnetA0YLovwv4yywHrIzA88sB1r5y7zKrTGZWf3ffrE8R40C1cZAe81-DTypaeGDmBWrmCmj7GAoLb4oPg3l305z9bavMxvuiV9EQhYi4DXZmW6Z6MWLn5Gdjll7iQYS3QeIvb77-f9Oz-4wtQ0JIq_169JyezIwLjfsBgGvJJMaBmE-j-lfMHYk",
        }}
      />

      {/* Main Content */}
      <main className="flex-1 w-full md:pl-64 pt-20 md:pt-0 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-16 md:pt-16">
          {/* Header */}
          <section className="mb-24 md:mb-32">
            <FadeIn animation="fade-in-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="heading-hero text-primary tracking-tight mb-2">
                    Welcome back, Julian.
                  </h1>
                  <p className="body-lead text-secondary max-w-2xl">
                    Your consulting projects are on track. Continue building your expertise.
                  </p>
                </div>
                <FadeIn animation="fade-in-right" delay={200}>
                  <div className="flex items-center gap-2 border border-border px-4 py-2 bg-surface-lowest hover-lift">
                    <span className="material-symbols-outlined text-forest text-[20px]">local_fire_department</span>
                    <span className="label-mono text-primary">
                      5 Day Streak <span className="text-meta mx-2">|</span> 2h daily goal
                    </span>
                  </div>
                </FadeIn>
              </div>
            </FadeIn>
          </section>

          {/* Stats */}
          <section className="mb-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-b border-border py-8 stagger-children">
              <FadeIn animation="fade-in-up" delay={0}>
                <div className="flex flex-col gap-2">
                  <span className="label-mono text-meta">Completed</span>
                  <span className="font-display text-3xl text-primary">4 Projects</span>
                </div>
              </FadeIn>
              <FadeIn animation="fade-in-up" delay={100}>
                <div className="flex flex-col gap-2 md:border-l border-border md:pl-8">
                  <span className="label-mono text-meta">Time Invested</span>
                  <span className="font-display text-3xl text-primary">42 Hours</span>
                </div>
              </FadeIn>
              <FadeIn animation="fade-in-up" delay={200}>
                <div className="flex flex-col gap-2 md:border-l border-border md:pl-8">
                  <span className="label-mono text-meta">Current Status</span>
                  <span className="font-display text-3xl text-forest flex items-center gap-2">
                    <span className="material-symbols-outlined">trending_up</span>
                    Accelerating
                  </span>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Active Projects */}
          <section className="mb-32">
            <FadeIn>
              <div className="flex items-center gap-4 mb-12">
                <span className="label-mono text-meta">01</span>
                <h2 className="label-mono text-primary">Active Projects</h2>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 gap-6 stagger-children">
              {activeProjects.map((p, i) => (
                <FadeIn key={p.title} animation="fade-in-up" delay={i * 150}>
                  <div className="border border-border p-6 md:p-8 bg-surface-lowest flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-surface transition-colors duration-300 hover-lift">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-2 py-1 bg-surface-variant text-secondary font-mono text-[10px] uppercase tracking-wider">{p.tag}</span>
                        <span className="text-xs text-meta font-mono">{p.phase}</span>
                      </div>
                      <h3 className="heading-card text-primary mb-2">{p.title}</h3>
                      <p className="text-secondary max-w-xl text-sm">{p.desc}</p>
                    </div>
                    <div className="w-full md:w-64 flex flex-col gap-3">
                      <div className="flex justify-between items-center text-xs font-mono text-meta uppercase">
                        <span>Progress</span>
                        <span>{p.progress}%</span>
                      </div>
                      <div className="h-1 w-full bg-surface-variant">
                        <div className="h-full bg-foreground transition-all duration-700" style={{ width: `${p.progress}%` }} />
                      </div>
                      <Link href="/workspace" className="mt-2 text-left font-mono text-xs text-primary underline hover:text-forest transition-colors flex items-center gap-1 w-fit">
                        Continue Work <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* Recommended */}
          <section className="mb-24">
            <FadeIn>
              <div className="flex items-center gap-4 mb-12">
                <span className="label-mono text-meta">02</span>
                <h2 className="label-mono text-primary">Recommended Tracks</h2>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
              {recommended.map((r, i) => (
                <FadeIn key={r.title} animation="fade-in-up" delay={i * 120}>
                  <Link
                    href="/project-detail"
                    className="border border-border p-6 flex flex-col h-full bg-surface-lowest hover:border-forest transition-colors duration-300 group cursor-pointer hover-lift"
                  >
                    <div className="h-32 mb-6 w-full bg-surface-variant overflow-hidden">
                      <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80" src={r.img} alt="" />
                    </div>
                    <h4 className="heading-card text-primary mb-2 group-hover:text-forest transition-colors">{r.title}</h4>
                    <p className="text-sm text-secondary mb-6 flex-1">{r.desc}</p>
                    <div className="flex justify-between items-center pt-4 border-t border-border mt-auto">
                      <span className="label-mono text-meta">{r.time}</span>
                      <span className="material-symbols-outlined text-secondary group-hover:text-forest transition-colors">add_circle</span>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
