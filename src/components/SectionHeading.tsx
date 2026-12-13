function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="mb-3 inline-flex items-center gap-2">
        <span className="h-1.5 w-6 rounded-full bg-orange-500" aria-hidden="true" />
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">{eyebrow}</p>
      </div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-slate-100 md:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  )
}

export default SectionHeading
