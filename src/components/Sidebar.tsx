"use client";

import Link from "next/link";
import { useState } from "react";

interface SidebarNavItem {
  label: string;
  icon: string;
  href: string;
}

interface SidebarProps {
  navItems: SidebarNavItem[];
  activeHref: string;
  user?: {
    name: string;
    track: string;
    avatar?: string;
  };
}

export default function Sidebar({ navItems, activeHref, user }: SidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden flex justify-between items-center w-full px-4 py-4 bg-background border-b border-border fixed top-0 z-50">
        <div className="font-display text-2xl text-primary">Upstart</div>
        <button onClick={() => setOpen(!open)} className="text-primary p-2">
          <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
        </button>
      </header>

      {/* Overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/30 z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed left-0 top-0 h-screen w-64 bg-surface-low border-r border-border py-16 z-40 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="px-6 mb-12">
          <div className="font-display text-2xl text-primary tracking-tight">Upstart</div>
        </div>
        <ul className="flex-1 space-y-2 mt-4 font-mono text-xs uppercase tracking-widest">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 py-3 pl-4 w-full transition-all ${
                  item.href === activeHref
                    ? "text-primary border-l-2 border-forest"
                    : "text-secondary hover:bg-surface-highest"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        {user && (
          <div className="px-6 mt-auto space-y-6">
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold text-xs overflow-hidden">
                {user.avatar ? (
                  <img className="object-cover w-full h-full" src={user.avatar} alt="" />
                ) : (
                  user.name.charAt(0)
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-primary">{user.name}</span>
                <span className="text-xs text-secondary font-mono">{user.track}</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
