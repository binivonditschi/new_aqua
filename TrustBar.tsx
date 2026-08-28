const ITEMS = [
  'Trusted by 200+ urban farmers across Germany',
  'Restaurants · Hotels · Home growers',
  'Harvest-ready in 6 months',
  'Recirculating water system',
  'Berlin · Munich · Hamburg',
  'Zero chemicals, zero antibiotics',
]

export default function TrustBar() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div
      data-header="dark"
      className="overflow-hidden border-y py-5"
      style={{ background: 'var(--abyss)', borderColor: 'rgba(173,239,237,0.14)' }}
    >
      <div className="marquee-track">
        {row.map((t, i) => (
          <span
            key={i}
            className="mono mx-8 flex items-center gap-8 whitespace-nowrap text-[0.75rem] uppercase tracking-[0.22em]"
            style={{ color: 'rgba(173,239,237,0.7)' }}
          >
            {t}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M8 1c1.5 3.5 3.5 5.5 7 7-3.5 1.5-5.5 3.5-7 7-1.5-3.5-3.5-5.5-7-7 3.5-1.5 5.5-3.5 7-7Z" stroke="var(--tide)" strokeWidth="1.2" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
