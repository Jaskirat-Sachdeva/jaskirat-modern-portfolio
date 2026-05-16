import { BriefcaseBusiness } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { experiences } from "@/data/siteContent";

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-white/[0.02] py-24">
      <div className="max-page flex flex-col items-center text-center">
        <SectionHeader eyebrow="Experience" title="Work experience" subtitle="A snapshot of my professional experience across embedded defence software, Agile delivery, CI/CD, web development and digital transformation." />
        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-full before:w-px before:bg-white/10 lg:before:left-1/2">
          {experiences.map((exp, index) => (
            <article key={`${exp.company}-${index}`} className={`relative grid gap-6 lg:grid-cols-2 ${index % 2 === 0 ? "" : "lg:[&>div]:col-start-2"}`}>
              <div className="glass card-hover ml-10 rounded-3xl p-7 lg:ml-0">
                <div className="mb-4 flex items-center gap-3 text-cyan-200">
                  <BriefcaseBusiness />
                  <span className="text-sm font-bold uppercase tracking-[0.25em]">{exp.dates}</span>
                </div>
                <h3 className="text-2xl font-black text-white">{exp.role}</h3>
                <p className="mt-2 text-lg font-semibold text-slate-300">{exp.company}</p>
                <ul className="mt-5 space-y-3 text-slate-300">
                  {exp.description.map((line) => (
                    <li key={line} className="flex gap-3 leading-7"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />{line}</li>
                  ))}
                </ul>
              </div>
              <div className="absolute left-0 top-8 grid h-8 w-8 place-items-center rounded-full border border-cyan-300/40 bg-ink text-xs font-black text-cyan-200 lg:left-1/2 lg:-translate-x-1/2">{index + 1}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
