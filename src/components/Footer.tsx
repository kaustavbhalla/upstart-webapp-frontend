import Link from "next/link";

interface FooterProps {
  variant?: "default" | "compact";
}

export default function Footer({ variant = "default" }: FooterProps) {
  const links = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact Support", href: "#" },
  ];

  if (variant === "compact") {
    return (
      <footer className="bg-background text-secondary border-t border-border w-full py-8">
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-16 max-w-[1200px] mx-auto gap-4 md:gap-0">
          <div className="font-display text-2xl text-primary mb-4 md:mb-0">Upstart</div>
          <div className="flex gap-6">
            {links.map((l) => (
              <a key={l.label} className="hover:text-primary transition-all duration-300 text-sm" href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="text-sm mt-4 md:mt-0">&copy; 2024 Upstart Professional Platform</div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-background flex flex-col md:flex-row justify-between items-center px-4 md:px-16 w-full py-12 max-w-[1200px] mx-auto border-t border-border mt-auto">
      <div className="font-display text-2xl text-primary font-bold mb-4 md:mb-0">Upstart</div>
      <div className="font-body text-base text-secondary mb-4 md:mb-0 order-last md:order-none">
        &copy; 2024 Upstart Professional Platform
      </div>
      <div className="flex space-x-6">
        {links.map((l) => (
          <a key={l.label} className="font-body text-base text-secondary hover:text-primary transition-colors" href={l.href}>
            {l.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
