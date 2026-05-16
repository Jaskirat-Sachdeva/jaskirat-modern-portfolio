"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { about, personalInfo } from "@/data/siteContent";
import { isFilled } from "@/lib/utils";

export default function Hero() {
  return (
    <section id="home" className="section-padding relative min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(94,231,255,.22),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,.18),transparent_30%),linear-gradient(180deg,#06111f,#091827)]" />
      <div className="absolute inset-0 -z-10 bg-grid bg-[length:42px_42px] opacity-30" />
      <div className="max-page grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            {personalInfo.location} · Available for software engineering opportunities
          </div>
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl ">
            {personalInfo.name}
            <span className="block gradient-text leading-[1.5]">{personalInfo.role}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">{about.intro}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="rounded-2xl bg-cyan-300 px-6 py-4 text-center font-bold text-ink shadow-glow transition hover:-translate-y-1">
              View Projects
            </a>
            <a href="#contact" className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-center font-bold text-white transition hover:-translate-y-1 hover:bg-white/10">
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {isFilled(personalInfo.github) && <a href={personalInfo.github} target="_blank"
              rel="noopener noreferrer" className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-200 hover:text-cyan-200"><Github /></a>}
            {isFilled(personalInfo.linkedin) && <a href={personalInfo.linkedin} target="_blank"
              rel="noopener noreferrer" className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-200 hover:text-cyan-200"><Linkedin /></a>}
            {isFilled(personalInfo.email) && <a href={`mailto:${personalInfo.email}`} target="_blank"
              rel="noopener noreferrer" className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-200 hover:text-cyan-200"><Mail /></a>}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-cyan-300/20 to-violet-500/20 blur-3xl" />
          <div className="glass relative rounded-[2.5rem] p-6">
            <img src={personalInfo.profileImage} alt="Profile" className="aspect-square w-full rounded-[2rem] border border-white/10 object-cover" />
            <div className="mt-6 grid grid-cols-2 gap-3">
              {about.highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm font-semibold text-slate-200">{item}</div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-400 lg:block"><ArrowDown className="animate-bounce" /></a>
    </section>
  );
}
