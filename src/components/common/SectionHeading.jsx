export default function SectionHeading({ eyebrow, title, subtitle, light = false, className = "" }) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${light ? "text-gold-400" : "text-brand-700"}`}>
          <span className="h-0.5 w-6 bg-gold-500" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-2 text-2xl font-bold sm:text-3xl ${light ? "text-white" : "text-brand-800"}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-2 max-w-2xl text-sm sm:text-base ${light ? "text-white/80" : "text-slate-600"}`}>{subtitle}</p>
      )}
    </div>
  );
}