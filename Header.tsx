import { useEffect, useState } from 'react'

interface HeaderProps {
  onReserve: () => void
  onBook: () => void
  onInvestors: () => void
  onHome: (sectionId?: string) => void
}

export default function Header({ onReserve, onBook, onInvestors, onHome }: HeaderProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-header]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const t = e.target.getAttribute('data-header')
            if (t === 'dark' || t === 'light') setTheme(t)
          }
        })
      },
      // header is ~72px tall; watch the band just under it
      { rootMargin: '-72px 0px -88% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  })

  return (
    <header
      data-theme={theme}
      className="site-header fixed top-0 left-0 right-0 z-50 border-b"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
        <button
          onClick={() => onHome()}
          className="font-grotesk text-lg font-extrabold tracking-tight"
          style={{ fontStretch: '118%', color: 'inherit', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          AquaCubes<span style={{ color: 'var(--tide)' }}>.</span>
        </button>

        <nav className="hidden items-center gap-8 text-[0.85rem] font-medium md:flex">
          <button className="opacity-80 transition-opacity hover:opacity-100" onClick={() => onHome('how')}>
            How It Works
          </button>
          <button className="opacity-80 transition-opacity hover:opacity-100" onClick={() => onHome('pricing')}>
            Pricing
          </button>
          <button className="opacity-80 transition-opacity hover:opacity-100" onClick={onBook}>
            Book Demo
          </button>
          <button className="opacity-80 transition-opacity hover:opacity-100" onClick={onInvestors}>
            Investors
          </button>
        </nav>

        <button
          onClick={onReserve}
          className="rounded-full px-5 py-2.5 text-[0.85rem] font-semibold transition-all duration-300"
          style={
            theme === 'dark'
              ? { background: 'var(--glow)', color: 'var(--abyss)' }
              : { background: 'var(--kelp)', color: 'var(--glow)' }
          }
        >
          Reserve My Cube
        </button>
      </div>
    </header>
  )
}
