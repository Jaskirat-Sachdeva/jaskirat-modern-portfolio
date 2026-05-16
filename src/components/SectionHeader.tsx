export default function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-cyan-200/80">{eyebrow}</p>
      <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h2>
      {subtitle && <p className="mt-5 text-lg leading-8 text-slate-300">{subtitle}</p>}
    </div>
  );
}
