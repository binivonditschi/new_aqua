import Reveal from '@/components/Reveal'

const STEPS = [
  {
    n: '01',
    title: 'Register',
    body: 'Fill the 60-second qualification form and get your unique customer reference. Instant confirmation — no calls, no paperwork.',
    meta: '60 seconds · free',
  },
  {
    n: '02',
    title: 'Choose your path',
    body: 'Starter (1 cube, €500), Growth (10 cubes, €50K) or Enterprise (custom). Your answers route you automatically — transparent pricing, no surprises.',
    meta: '3 tiers · one decision',
  },
  {
    n: '03',
    title: 'Pre-order & pay Kaution',
    body: 'Secure checkout by card or PayPal. Your reservation fee becomes your deposit the day your cube is delivered.',
    meta: 'Stripe · PayPal · secured',
  },
]

export default function HowItWorks({ onReserve }: { onReserve: () => void }) {
  return (
    <section id="how" data-header="light" className="py-28 md:py-36" style={{ background: 'var(--paper)' }}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal>
          <p className="label-mono mb-4" style={{ color: 'var(--tide)' }}>
            The whole journey
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-xl mb-16 md:mb-24" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.2rem)', color: 'var(--abyss)' }}>
            Three steps.
            <br />
            That's it.
          </h2>
        </Reveal>

        <div>
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="step-row grid items-center gap-6 border-t py-10 md:grid-cols-[auto_1fr_1.2fr_auto] md:gap-14 md:py-14" style={{ borderColor: 'rgba(3,38,37,0.16)' }}>
                <span className="step-numeral select-none">{s.n}</span>
                <h3 className="font-display text-2xl uppercase md:text-4xl" style={{ color: 'var(--abyss)' }}>
                  {s.title}
                </h3>
                <p className="max-w-lg text-[1.02rem] font-light leading-relaxed" style={{ color: 'rgba(3,38,37,0.75)' }}>
                  {s.body}
                </p>
                <span className="mono whitespace-nowrap text-[0.72rem] uppercase tracking-[0.16em]" style={{ color: 'var(--tide)' }}>
                  {s.meta}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-16">
            <button onClick={onReserve} className="btn-primary">
              Start Step 1 — Register
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
