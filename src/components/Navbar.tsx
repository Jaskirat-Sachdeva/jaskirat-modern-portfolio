"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { personalInfo } from "@/data/siteContent";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <nav className="max-page section-padding flex h-20 items-center justify-between">
        <a href="#home" className="group flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-lg font-black text-cyan-200 shadow-glow">JS</div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-200/80">PORTFOLIO WEBSITE</p>
            <p className="font-bold text-white transition group-hover:text-cyan-200">{personalInfo.logoText}</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-cyan-200">
              {link.label}
            </a>
          ))}
        </div>

        <button className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="section-padding border-t border-white/10 bg-ink/95 pb-6 lg:hidden">
          <div className="max-page flex flex-col gap-4 pt-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-lg font-semibold text-slate-200 hover:bg-white/5">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
