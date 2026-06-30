import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const careers = [
  { category: "Strategy & Advisory", title: "Management Consulting", desc: "Analyze complex business problems, derive strategic insights, and master the art of the executive presentation.", projects: 12, active: false },
  { category: "Capital Markets", title: "Investment Banking", desc: "Develop rigorous financial modeling skills, valuation expertise, and deep market analysis capabilities.", projects: 8, active: false },
  { category: "Product & Innovation", title: "Product Management", desc: "Bridge the gap between engineering, design, and business to build high-impact digital products.", projects: 15, active: true },
];

const recommendedProjects = [
  { num: "01", title: "Market Sizing for Neobank Entry", desc: "Determine the TAM, SAM, and SOM for a digital bank launching in South East Asia.", difficulty: "Advanced", time: "Est. 12 Hours", featured: true },
  { num: "02", title: "LBO Modeling for Retail Giant", desc: "Construct a 3-statement LBO model with sensitivity analysis for a mid-cap target.", difficulty: "Expert", time: "Est. 20 Hours", featured: false },
  { num: "03", title: "UX Audit for Fintech App", desc: "Conduct a comprehensive heuristic evaluation and propose design improvements for conversion.", difficulty: "Intermediate", time: "Est. 8 Hours", featured: false },
];

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen page-enter">
      <Navbar activePage="/careers" showCta={false} sticky={false} />

      <main className="pt-24 pb-32 max-w-[1200px] mx-auto px-4 md:px-16">
        {/* Career Selection */}
        <section className="mt-16">
          <FadeIn>
            <div className="flex items-baseline gap-4 mb-12">
              <span className="label-mono text-forest">01 / Choose Your Path</span>
              <div className="h-px flex-grow bg-border" />
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
            {careers.map((c, i) => (
              <FadeIn key={c.title} animation="fade-in-up" delay={i * 150}>
                <Link
                  href="/projects"
                  className={`group border border-border p-8 hover:border-forest transition-all duration-300 flex flex-col h-full hover-lift ${c.active ? "bg-surface-low" : ""}`}
                >
                  <span className={`label-mono mb-6 ${c.active ? "text-forest" : "text-meta"}`}>{c.category}</span>
                  <h3 className="heading-section mb-4 text-text-light">{c.title}</h3>
                  <p className="text-secondary font-body mb-8 flex-grow">{c.desc}</p>
                  <div className="flex justify-between items-center pt-6 border-t border-border">
                    <span className="font-mono text-xs">{c.projects} Recommended Projects</span>
                    <span className="material-symbols-outlined text-forest group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Recommended Projects */}
        <section className="mt-32">
          <FadeIn>
            <div className="flex items-baseline gap-4 mb-12">
              <span className="label-mono text-forest">02 / Recommended for You</span>
              <div className="h-px flex-grow bg-border" />
            </div>
          </FadeIn>
          <div className="space-y-0">
            {recommendedProjects.map((p, i) => (
              <FadeIn key={p.num} animation="fade-in-left" delay={i * 120}>
                <div className="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-8 border-b border-border hover:bg-surface-low transition-colors px-4 -mx-4">
                  <div className="md:col-span-1">
                    <span className="font-display text-[48px] text-surface-highest leading-none">{p.num}</span>
                  </div>
                  <div className="md:col-span-6">
                    <h4 className="heading-section text-text-light group-hover:text-primary transition-colors">{p.title}</h4>
                    <p className="font-body text-secondary mt-1">{p.desc}</p>
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-forest">signal_cellular_alt</span>
                      <span className="font-mono text-xs uppercase">Difficulty: {p.difficulty}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-forest">schedule</span>
                      <span className="font-mono text-xs uppercase">{p.time}</span>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex justify-end">
                    <Link
                      href="/project-detail"
                      className={`${p.featured ? "bg-forest text-on-primary" : "border border-text-light text-text-light hover:bg-text-light hover:text-on-primary"} px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors`}
                    >
                      Start Project
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Visual Anchor */}
        <section className="mt-32">
          <FadeIn animation="scale-in">
            <div className="relative h-[400px] w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-border">
              <div className="bg-cover bg-center w-full h-full transform hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFsk1g_2G35vvc7om--2k6krXJtPBLuga-81rqhALmPeqp4B-7rbgjxdaPCam53rHZgFQgZr0Uu2z2La45Z3x_zDNyU6Zh7rSerK8417XCkoei31pqWHNFYlsLmPx2So2IE2H7BDH5I8GP8kj4-STr0qZGZpRxdOHc6mbxs-q7Bvml0G2Qmo5q2_aqm-MjZaVB-it7PdVP203vS-tGRM40iljCxeNpikx9jjwln5NDPQ7ADrXJZqrXXC__JNOXXi6XKH1PR9jfRWc')" }} />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
              <div className="absolute bottom-12 left-12 max-w-lg">
                <h2 className="font-display text-white mb-4 text-[48px] leading-tight" style={{ letterSpacing: "-0.02em" }}>Precision is the hallmark of the professional.</h2>
                <p className="font-mono text-white/80 uppercase tracking-widest">Industry Insight / 2024</p>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <Footer />
    </div>
  );
}
