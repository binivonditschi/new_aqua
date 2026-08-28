import Reveal from '@/components/Reveal'
import { TIER_INFO, type Tier } from '@/lib/lead'

interface TiersProps {
  onReserve: (tier: Tier) => void
  onBook: () => void
}

const ORDER: Tier[] = ['starter', 'growth', 'enterprise']
const TAGLINES: Record<Tier, string> = {
  starter: 'Test one full harvest',
  growth: 'Launch your urban farm',
  enterprise: 'Chains · hotels · distributors',
}

export default function Tiers({ onReserve, onBook }: TiersProps) {
  return (
    <section id="pricing" data-header="light" className="py-28 md:py-36" style={{ background: 'var(--paper)' }}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-16 grid items-end gap-8 md:mb-20 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <p className="label-mono mb-4" style={{ color: 'var(--tide)' }}>
                Pre-order pricing
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="headline-xl" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.2rem)', color: 'var(--abyss)' }}>
                Pick your scale.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-md text-[1.02rem] font-light leading-relaxed md:justify-self-end" style={{ color: 'rgba(3,38,37,0.7)' }}>
              Every reservation fee (Kaution) converts automatically into your security deposit on
              delivery day. Withdraw before activation and standard refund terms apply.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="mono mb-2 hidden grid-cols-[1.1fr_0.7fr_0.8fr_0.8fr_auto] gap-6 px-2 pb-3 text-[0.68rem] uppercase tracking-[0.18em] md:grid" style={{ color: 'rgba(3,38,37,0.5)' }}>
            <span>Tier</span>
            <span>Cubes</span>
            <span>Kaution</span>
            <span>Subscription</span>
            <span className="w-44 text-right">Next step</span>
          </div>
        </Reveal>

        {ORDER.map((t, i) => {
          const info = TIER_INFO[t]
          return (
            <Reveal key={t} delay={i * 120}>
              <div className="tier-row grid items-center gap-4 px-2 py-8 md:grid-cols-[1.1fr_0.7fr_0.8fr_0.8fr_auto] md:gap-6 md:py-10">
                <div>
                  <div className="font-display text-2xl uppercase md:text-3xl" style={{ color: 'var(--abyss)' }}>
                    {info.label}
                  </div>
                  <div className="mono mt-1 text-[0.7rem] uppercase tracking-[0.16em]" style={{ color: 'var(--tide)' }}>
                    {TAGLINES[t]}
                  </div>
                  <p className="mt-3 max-w-sm text-sm font-light leading-relaxed md:hidden" style={{ color: 'rgba(3,38,37,0.65)' }}>
                    {info.blurb}
                  </p>
                </div>
                <div className="text-sm font-medium" style={{ color: 'var(--abyss)' }}>
                  {info.cubes}
                </div>
                <div className="font-display text-xl md:text-2xl" style={{ color: 'var(--kelp)' }}>
                  {info.kaution}
                </div>
                <div className="text-sm font-light" style={{ color: 'rgba(3,38,37,0.7)' }}>
                  {info.term}
                </div>
                <div className="md:w-44 md:text-right">
                  {t === 'enterprise' ? (
                    <button
                      onClick={onBook}
                      className="btn-ghost link-arrow p-0 font-semibold"
                      style={{ color: 'var(--kelp)' }}
                    >
                      Talk to us
                      <svg className="arrow" width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden>
                        <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      onClick={() => onReserve(t)}
                      className="btn-ghost link-arrow p-0 font-semibold"
                      style={{ color: 'var(--kelp)' }}
                    >
                      Reserve
                      <svg className="arrow" width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden>
                        <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          )
        })}

        <Reveal delay={150}>
          <p className="mono mt-8 text-[0.7rem] uppercase tracking-[0.16em]" style={{ color: 'rgba(3,38,37,0.5)' }}>
            14-day withdrawal right for consumers · Custom terms for B2B · Stripe PCI-compliant checkout
          </p>
        </Reveal>
      </div>
    </section>
  )
}
