export function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string
  eyebrow: string
  title: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-champagne">{eyebrow}</p>
      <h2 id={id} className="font-serif text-3xl tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
