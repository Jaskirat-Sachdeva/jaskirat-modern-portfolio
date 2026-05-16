import SectionHeader from "./SectionHeader";
import { about, skills } from "@/data/siteContent";

export default function About() {
  return (
    <section id="about" className="section-padding py-24">
      <div className="max-page flex flex-col items-center text-center">
        <SectionHeader
          eyebrow="About"
          title="Engineering reliable software with modern execution."
          subtitle={about.details}
        />

        <div className="mx-auto mt-12 grid w-full max-w-6xl gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="glass rounded-3xl p-8 card-hover">
            <h3 className="text-2xl font-black text-white">What I focus on</h3>
            <p className="mt-4 leading-8 text-slate-300">
              I focus on building reliable, maintainable software that connects strong engineering principles with real user value. I’m especially interested in embedded systems, real-time data, telemetry, developer tools, interactive dashboards, protocol parsing, automation and AI-assisted workflows. I enjoy working on projects where performance, clarity, testing and clean architecture matter just as much as the final user experience.
            </p>
          </div>

          <div className="glass rounded-3xl p-8 card-hover">
            <h3 className="text-2xl font-black text-white">Core skills</h3>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}