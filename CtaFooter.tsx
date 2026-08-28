import Reveal from '@/components/Reveal'

interface CtaFooterProps {
  onReserve: () => void
  onBook: () => void
  onInvestors: () => void
}

export default function CtaFooter({ onReserve, onBook, onInvestors }: CtaFooterProps) {
  return (
    <>
      {/* final CTA band */}
      <section data-header="light" className="py-28 md:py-36" style={{ background: 'var(--aqua)' }}>
        <div className="mx-auto max-w-[1440px] px-5 text-center md:px-10">
          <Reveal>
            <p className="label-mono mb-6" style={{ color: 'var(--kelp)' }}>
              Production slots are limited per batch
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-xl mx-auto max-w-4xl" style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)', color: 'var(--abyss)' }}>
              Your fish are waiting.
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
              <button onClick={onReserve} className="btn-primary" style={{ background: 'var(--abyss)', color: 'var(--glow)' }}>
                Reserve My Cube
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                  <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button onClick={onBook} className="btn-ghost link-arrow" style={{ color: 'var(--kelp)' }}>
                Book a free demo first
                <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                  <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* footer */}
      <footer data-header="dark" className="pt-20" style={{ background: 'var(--abyss)', color: 'var(--paper)' }}>
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-12 pb-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <p className="font-grotesk text-xl font-extrabold" style={{ fontStretch: '118%' }}>
                AquaCubes<span style={{ color: 'var(--tide)' }}>.</span>
              </p>
              <p className="mt-4 max-w-xs text-sm font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.6)' }}>
                AI-powered urban fish farming. Fresh protein, grown where it's eaten.
              </p>
              <p className="mono mt-6 text-[0.7rem] uppercase tracking-[0.18em]" style={{ color: 'rgba(173,239,237,0.5)' }}>
                hello@aquacubes.example
              </p>
            </div>
            <div>
              <p className="label-mono mb-5" style={{ color: 'var(--aqua)' }}>Reserve</p>
              <ul className="space-y-3 text-sm font-light" style={{ color: 'rgba(255,253,245,0.7)' }}>
                <li><button className="hover:underline" onClick={onReserve}>Starter — €500</button></li>
                <li><button className="hover:underline" onClick={onReserve}>Growth — €50,000</button></li>
                <li><button className="hover:underline" onClick={onBook}>Enterprise — talk to us</button></li>
              </ul>
            </div>
            <div>
              <p className="label-mono mb-5" style={{ color: 'var(--aqua)' }}>Company</p>
              <ul className="space-y-3 text-sm font-light" style={{ color: 'rgba(255,253,245,0.7)' }}>
                <li><a className="hover:underline" href="#how">How it works</a></li>
                <li><a className="hover:underline" href="#pricing">Pricing</a></li>
                <li><button className="hover:underline" onClick={onBook}>Book a demo</button></li>
                <li><button className="hover:underline" onClick={onInvestors}>Investors</button></li>
              </ul>
            </div>
            <div>
              <p className="label-mono mb-5" style={{ color: 'var(--aqua)' }}>Legal</p>
              <ul className="space-y-3 text-sm font-light" style={{ color: 'rgba(255,253,245,0.7)' }}>
                <li><span className="cursor-pointer hover:underline">Imprint</span></li>
                <li><span className="cursor-pointer hover:underline">Terms &amp; Kaution conditions</span></li>
                <li><span className="cursor-pointer hover:underline">Privacy / GDPR</span></li>
              </ul>
            </div>
          </div>

          {/* giant wordmark */}
          <div className="select-none overflow-hidden border-t pt-8" style={{ borderColor: 'rgba(173,239,237,0.12)' }}>
            <div
              className="font-display whitespace-nowrap text-center uppercase leading-none"
              style={{ fontSize: 'clamp(3.4rem, 12.5vw, 12rem)', color: 'rgba(173,239,237,0.12)' }}
              aria-hidden
            >
              AquaCubes
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t py-6" style={{ borderColor: 'rgba(173,239,237,0.12)' }}>
            <p className="mono text-[0.68rem] uppercase tracking-[0.16em]" style={{ color: 'rgba(255,253,245,0.4)' }}>
              © {new Date().getFullYear()} AquaCubes — Demo site
            </p>
            <p className="mono text-[0.68rem] uppercase tracking-[0.16em]" style={{ color: 'rgba(255,253,245,0.4)' }}>
              Made with recirculated water
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
