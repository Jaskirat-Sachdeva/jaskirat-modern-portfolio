import { Award, ExternalLink } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { certifications } from "@/data/siteContent";
import { isFilled } from "@/lib/utils";

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-white/[0.02] py-24">
      <div className="max-page flex flex-col items-center text-center">
        <SectionHeader eyebrow="Credentials" title="Certifications" subtitle="Professional certifications and continuous learning across Agile delivery, full-stack software development, cloud-native engineering, DevOps and applied artificial intelligence." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert) => (
            <article key={cert.title} className="glass card-hover rounded-3xl p-7">
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200"><Award /></div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-200/75">{cert.provider}</p>
              <h3 className="mt-3 text-2xl font-black text-white">{cert.title}</h3>
              <p className="mt-2 text-sm font-semibold text-violet-200">{cert.date}</p>
              <p className="mt-4 leading-7 text-slate-300">{cert.description}</p>
              {isFilled(cert.link) && <a href={cert.link} target="_blank"
                rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-bold text-slate-100 hover:bg-white/10">View certificate <ExternalLink size={17} /></a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
