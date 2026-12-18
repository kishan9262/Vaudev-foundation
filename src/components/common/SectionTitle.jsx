export function SectionTitle({ eyebrow, title, text, align = 'left', light = false }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow ? <p className="mb-3 text-sm font-semibold text-secondary">{eyebrow}</p> : null}
      <h2 className={`text-3xl font-semibold tracking-tight md:text-4xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {text ? (
        <p className={`mt-4 text-base leading-relaxed text-pretty md:text-lg ${light ? 'text-white/85' : 'text-muted'}`}>{text}</p>
      ) : null}
    </div>
  )
}
