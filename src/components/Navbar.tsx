"use client";

import Link from "next/link";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  activePage?: string;
  navItems?: NavItem[];
  showCta?: boolean;
  sticky?: boolean;
}

const defaultNavItems: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Career Goals", href: "/careers" },
  { label: "Workspace", href: "/workspace" },
];

export default function Navbar({ activePage, navItems = defaultNavItems, showCta = true, sticky = true }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className={`bg-background flex justify-between items-center w-full px-4 md:px-16 py-4 max-w-[1200px] mx-auto border-b border-border ${
        sticky ? "sticky top-0 z-50" : ""
      }`}
    >
      <div className="font-display text-2xl text-primary font-bold tracking-tight">
        Upstart
      </div>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center space-x-8">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`font-body text-base transition-colors hover:text-forest ${
              activePage === item.href
                ? "text-primary font-bold border-b-2 border-foreground pb-1"
                : "text-secondary"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center space-x-4">
        {showCta && (
          <Link
            href="/dashboard"
            className="hidden md:flex items-center justify-center bg-forest text-text-dark font-mono text-xs px-6 py-3 hover:bg-opacity-90 transition-all uppercase tracking-widest"
          >
            Get Started
          </Link>
        )}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-primary p-2"
        >
          <span className="material-symbols-outlined">{mobileOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border px-4 py-6 z-40">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`font-body text-base transition-colors ${
                  activePage === item.href ? "text-forest font-bold" : "text-secondary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            {showCta && (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="bg-forest text-text-dark font-mono text-xs px-6 py-3 text-center uppercase tracking-widest"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
