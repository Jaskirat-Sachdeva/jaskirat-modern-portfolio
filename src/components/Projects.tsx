"use client";

import { useMemo, useState } from "react";
import { Github, PlayCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { projects } from "@/data/siteContent";
import { isFilled } from "@/lib/utils";

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-padding py-24">
      <div className="max-page">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <SectionHeader
            eyebrow="Portfolio"
            title="Selected projects"
            subtitle="A selection of personal, university and technical projects showcasing my work across full-stack development, embedded-style systems, real-time data, AI, cloud deployment and interactive web applications."
          />

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                  active === cat
                    ? "bg-cyan-300 text-ink shadow-lg shadow-cyan-300/20"
                    : "border border-white/10 bg-white/5 text-slate-200 hover:border-cyan-300/30 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.title}
              className="glass card-hover overflow-hidden rounded-3xl"
            >
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-52 w-full border-b border-white/10 object-cover"
              />

              <div className="p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-violet-400/15 px-3 py-1 text-xs font-bold text-violet-100">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-black text-ink">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black leading-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-24 leading-7 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  {isFilled(project.github) && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-bold text-slate-100 hover:bg-white/10"
                    >
                      <Github size={18} /> Code
                    </a>
                  )}

                  {isFilled(project.demo) && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-4 py-3 font-black text-ink hover:opacity-90"
                    >
                      <PlayCircle size={18} /> Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}