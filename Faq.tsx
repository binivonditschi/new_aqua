import { useState } from 'react'
import Reveal from '@/components/Reveal'

const FAQS = [
  {
    q: 'What exactly is the Kaution — is it a purchase?',
    a: 'The Kaution is a reservation fee that holds your production slot: €500 for Starter, €50,000 for Growth (€5,000 per cube). The day your cube is delivered and your subscription activates, it automatically converts into your security deposit. It is not an extra cost — it is your deposit, paid early.',
  },
  {
    q: 'Can I withdraw and get my money back?',
    a: 'Yes. Consumers (B2C) have a 14-day withdrawal right from the moment of payment. After that and until delivery, refunds follow the cancellation scale in our T&Cs. Enterprise contracts carry custom terms negotiated with your advisor.',
  },
  {
    q: 'When will my AquaCube be delivered?',
    a: 'Starter cubes ship within 8–12 weeks of reservation. Growth batches ship within 12–16 weeks including a site-readiness check. You will see your live position in the production queue after reserving.',
  },
  {
    q: 'What does the subscription cover?',
    a: 'The subscription covers the AI monitoring service, replacement filters and bio-media, fingerling supply, and harvest support. Starter runs a 6-month minimum; Growth runs 24 months. The cube hardware itself is yours from day one.',
  },
  {
    q: 'How much can I actually harvest and earn?',
    a: 'One cube raises up to 25 kg of tilapia per ~6-month cycle plus herbs on the outflow. At typical restaurant or market prices that is roughly €800–1,200 of produce per cube per cycle. Ten cubes scale linearly — many Growth farmers supply two or three local kitchens.',
  },
  {
    q: 'What happens after I pre-order?',
    a: 'You receive an instant confirmation with your customer reference, a contract preview, and access to the onboarding portal: site-preparation checklist, setup videos and your delivery timeline. Enterprise leads get a call from a dedicated advisor within 24 hours.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section data-header="dark" className="py-28 md:py-36" style={{ background: 'var(--abyss)', color: 'var(--paper)' }}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-14 md:grid-cols-[0.9fr_1.4fr]">
          <div>
            <Reveal>
              <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>
                Questions
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="headline-xl" style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)' }}>
                Before you
                <br />
                reserve.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xs text-[1rem] font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.65)' }}>
                The essentials about the Kaution, delivery and subscriptions. Anything else — book a
                free discovery call and ask a human.
              </p>
            </Reveal>
          </div>

          <div>
            {FAQS.map((f, i) => {
              const isOpen = open === i
              return (
                <Reveal key={f.q} delay={i * 70}>
                  <div className="faq-item" style={{ borderColor: 'rgba(255,253,245,0.14)' }}>
                    <button
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                    >
                      <span className="font-grotesk text-lg font-semibold md:text-xl">{f.q}</span>
                      <span className={`faq-icon ${isOpen ? 'open' : ''}`} aria-hidden>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M10 3v14M3 10h14" stroke="var(--aqua)" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                    <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                      <div>
                        <p className="max-w-2xl pb-7 text-[1rem] font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.72)' }}>
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
