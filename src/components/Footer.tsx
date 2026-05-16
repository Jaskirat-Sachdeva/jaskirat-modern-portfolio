import { personalInfo } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="section-padding border-t border-white/10 py-10">
      <div className="max-page flex flex-col justify-between gap-4 text-sm text-slate-400 sm:flex-row">
        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <p>Built with Next.js, Tailwind CSS and Framer Motion.</p>
      </div>
    </footer>
  );
}
