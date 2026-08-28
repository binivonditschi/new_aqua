import RippleCanvas from '@/components/RippleCanvas'
import Reveal from '@/components/Reveal'

interface HeroProps {
  onReserve: () => void
  onBook: () => void
}

export default function Hero({ onReserve, onBook }: HeroProps) {
  return (
    <section data-header="dark" className="relative min-h-screen overflow-hidden" style={{ background: 'var(--abyss)', color: 'var(--paper)' }}>
      {/* interactive water surface */}
      <RippleCanvas className="absolute inset-0 h-full w-full" />

      {/* gradient veil for legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(3,38,37,0.92) 0%, rgba(3,38,37,0.55) 42%, rgba(3,38,37,0.12) 68%, rgba(3,38,37,0.35) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1440px] items-center gap-10 px-5 pb-24 pt-32 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:pt-24">
        <div>
          <Reveal>
            <p className="label-mono mb-6 flex items-center gap-3" style={{ color: 'var(--aqua)' }}>
              <span className="pulse-dot inline-block h-2 w-2 rounded-full" style={{ background: 'var(--aqua)' }} />
              AI-powered urban fish farming — pre-orders open
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="headline-xl" style={{ fontSize: 'clamp(2.6rem, 6.4vw, 5.6rem)' }}>
              Grow fresh fish
              <br />
              in your city.
              <br />
              <span style={{ color: 'var(--tide)' }}>No ocean required.</span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-md text-lg font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.78)' }}>
              AquaCubes are compact, app-controlled farming cubes that recirculate 90% of their
              water and raise zero-chemical fish — in a restaurant, a basement, or your backyard.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button onClick={onReserve} className="btn-primary">
                Reserve My Cube
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                  <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button onClick={onBook} className="btn-ghost link-arrow" style={{ color: 'var(--aqua)' }}>
                Book a free demo
                <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                  <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </Reveal>

          <Reveal delay={480}>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
              {['90% less water', 'Zero antibiotics', 'AI-controlled', '6-month harvest'].map((b) => (
                <span key={b} className="mono flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: 'rgba(211,255,254,0.75)' }}>
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M2 7.5 5.5 11 12 3.5" stroke="var(--aqua)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {b}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* product render */}
        <Reveal delay={300} className="relative hidden md:block">
          <div className="animate-floaty">
            <img
              src="/images/hero-cube.png"
              alt="AquaCube — compact home fish-farming cube with tilapia"
              className="w-full"
              style={{
                WebkitMaskImage:
                  'radial-gradient(115% 115% at 62% 42%, black 52%, rgba(0,0,0,0.6) 68%, transparent 82%)',
                maskImage:
                  'radial-gradient(115% 115% at 62% 42%, black 52%, rgba(0,0,0,0.6) 68%, transparent 82%)',
              }}
            />
          </div>
        </Reveal>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <div className="mono text-[0.65rem] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,253,245,0.45)' }}>
          Scroll
        </div>
      </div>
    </section>
  )
}
