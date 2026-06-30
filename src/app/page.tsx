import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

const industries = [
  { name: "Consulting", icon: "cases" },
  { name: "Finance", icon: "account_balance" },
  { name: "Data Analytics", icon: "bar_chart" },
  { name: "Marketing", icon: "campaign" },
  { name: "Product Mgmt", icon: "category" },
  { name: "Software Dev", icon: "code" },
  { name: "UI/UX", icon: "dashboard" },
  { name: "HR", icon: "groups" },
];

const steps = [
  { num: "01", title: "Choose your path", desc: "Define your career goal." },
  { num: "02", title: "Get a project", desc: "Receive a recommended, industry-relevant brief." },
  { num: "03", title: "Build with AI guidance", desc: "Step-by-step instructions from your mentor." },
  { num: "04", title: "Showcase your work", desc: "Add a high-quality project to your portfolio." },
];

const plans = [
  {
    name: "Basic",
    price: "$0",
    features: ["1 active project", "Standard AI guidance", "Community access"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    features: ["Unlimited projects", "Advanced AI mentor", "Portfolio export", "Priority support"],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Teams",
    price: "Custom",
    features: ["Everything in Pro", "Team analytics", "Custom projects"],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar navItems={[
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Sign in", href: "/dashboard" },
      ]} />

      <main className="flex-grow flex flex-col items-center w-full">
        {/* Hero */}
        <section className="w-full max-w-[1200px] px-4 md:px-16 py-24 md:py-32 flex flex-col items-center text-center">
          <FadeIn animation="fade-in-up" delay={0}>
            <h1 className="heading-hero text-primary max-w-4xl mb-6">
              Build <span className="italic text-forest">real experience</span> through AI-guided professional projects.
            </h1>
          </FadeIn>
          <FadeIn animation="fade-in-up" delay={150}>
            <p className="body-lead text-secondary max-w-2xl mb-12">
              Bridge the gap between theory and practice with industry-standard projects.
            </p>
          </FadeIn>
          <FadeIn animation="fade-in-up" delay={300}>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                href="/dashboard"
                className="bg-forest text-text-dark font-mono text-xs px-8 py-4 hover:bg-opacity-90 transition-all uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(22,52,43,1)] hover:shadow-none hover:translate-y-[2px] hover:translate-x-[2px]"
              >
                Start Building
              </Link>
              <button className="border border-border text-primary font-mono text-xs px-8 py-4 hover:border-primary transition-all uppercase tracking-widest bg-transparent">
                See How It Works
              </button>
            </div>
          </FadeIn>
          <FadeIn animation="scale-in" delay={500} className="mt-24 w-full">
            <div className="w-full h-[400px] border border-border bg-surface-low flex items-center justify-center overflow-hidden relative">
              <div className="bg-cover bg-center w-full h-full opacity-80 mix-blend-multiply" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAyEcqVObNv9OeypUWEvOyPKH2G9NwLbwysZ8GIuQpFzCSybR2GVn178IDB1VJWzjRnFbSl5pyfvIKUB3YGURa7RJ687YA_lhJQ1zQ8ZALWlSNiTiy7vWQFZdZRMc5lo0K0tidmiVtU162wO3CJK4bMbGe_iBSEcsSa0Ijw9zYEWe1AN2tvdinEYBlBQFmsR9KvzPE2QFM7PIh_8OI-UKMsrezWgyYFxa7_jahpySi33lSSoz1ENdzPHdENBPB4s68ZO_N7GLAbpXY')" }} />
            </div>
          </FadeIn>
        </section>

        {/* How It Works */}
        <section className="w-full max-w-[1200px] px-4 md:px-16 py-24 border-t border-border">
          <FadeIn>
            <div className="mb-16">
              <span className="label-mono text-secondary">01 / The Process</span>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {steps.map((step) => (
              <FadeIn key={step.num} animation="fade-in-up" delay={Number(step.num) * 100}>
                <div className="flex flex-col border border-border p-8 bg-surface hover:border-forest transition-colors duration-300 hover-lift h-full">
                  <span className="font-display text-3xl text-surface-dim mb-8">{step.num}</span>
                  <h3 className="heading-card text-primary mb-4">{step.title}</h3>
                  <p className="font-body text-base text-secondary">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Industries */}
        <section className="w-full max-w-[1200px] px-4 md:px-16 py-24 border-t border-border">
          <FadeIn>
            <div className="mb-16">
              <span className="label-mono text-secondary">02 / Industries</span>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-children">
            {industries.map((ind, i) => (
              <FadeIn key={ind.name} animation="fade-in-up" delay={i * 60}>
                <Link
                  href="/projects"
                  className="border border-border p-6 flex flex-col items-center justify-center text-center hover:bg-surface-low transition-colors group cursor-pointer h-32 hover-lift"
                >
                  <span className="material-symbols-outlined text-secondary group-hover:text-forest mb-3 transition-colors">{ind.icon}</span>
                  <span className="label-mono text-primary">{ind.name}</span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="w-full max-w-[1200px] px-4 md:px-16 py-24 border-t border-border mb-12">
          <FadeIn>
            <div className="mb-16 text-center">
              <span className="label-mono text-secondary block mb-4">03 / Pricing</span>
              <h2 className="heading-section text-primary">Simple, transparent pricing.</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto stagger-children">
            {plans.map((plan, i) => (
              <FadeIn key={plan.name} animation="fade-in-up" delay={i * 150}>
                <div
                  className={`border p-8 flex flex-col h-full ${plan.popular ? "border-forest bg-surface-low relative shadow-[4px_4px_0px_0px_rgba(22,52,43,0.1)]" : "border-border bg-surface hover:border-primary"} transition-colors hover-lift`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 bg-forest text-text-dark font-mono text-[10px] px-3 py-1 uppercase tracking-widest">
                      Popular
                    </div>
                  )}
                  <h3 className={`label-mono mb-2 ${plan.popular ? "text-forest" : "text-primary"}`}>{plan.name}</h3>
                  <div className="font-display text-[40px] text-primary mb-6">
                    {plan.price}
                    {plan.price !== "Custom" && <span className="text-[16px] text-secondary font-body">/mo</span>}
                  </div>
                  <ul className="space-y-4 mb-8 flex-grow font-body text-base text-secondary">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start">
                        <span className="material-symbols-outlined text-foreground mr-2 text-[20px]">check</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`w-full font-mono text-xs px-4 py-3 hover:opacity-90 transition-all uppercase tracking-widest ${
                      plan.popular
                        ? "bg-forest text-text-dark"
                        : "border border-border text-primary hover:border-primary bg-transparent"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
