import { useMemo, useState } from 'react'
import Reveal from '@/components/Reveal'
import { nextInvestorRef, saveInvestor, type InvestorLead } from '@/lib/lead'

interface InvestorsPageProps {
  onBook: (ucid?: string) => void
  onHome: () => void
}

const DRIVERS = [
  {
    n: '01',
    title: 'Protein is moving into the city',
    body: 'Fish is the fastest-growing protein category in Europe, while supply chains stay long, fragile and import-dependent. Urban aquaculture cuts the distance between farm and plate to meters, not thousands of kilometers.',
    meta: 'Demand-side shift',
  },
  {
    n: '02',
    title: 'Hardware + subscription economics',
    body: 'AquaCubes sells the cube, then earns recurring subscription revenue for AI monitoring, consumables and harvest support. Pre-order Kaution fees fund production before we ship — negative working-capital cycle.',
    meta: 'Recurring · prepaid',
  },
  {
    n: '03',
    title: 'Sustainability is now a buying criterion',
    body: '90% less water than conventional aquaculture, zero antibiotics, zero food miles. Restaurants, hotels and retailers increasingly source on exactly these metrics — and pay a premium for them.',
    meta: 'Regulation & ESG tailwind',
  },
]

const UNIT_ECON = [
  { k: 'Reservation fee per cube (Kaution)', v: '€500 – €5,000', note: 'Paid at pre-order, converts to deposit at delivery' },
  { k: 'Harvest per cube per cycle', v: '≈ 25 kg tilapia', note: '~6-month cycle, plus herbs on the outflow' },
  { k: 'Produce value per cube per cycle', v: '€800 – €1,200', note: 'At typical restaurant / market prices' },
  { k: 'Subscription', v: '6 – 24 months min.', note: 'AI service, consumables, fingerlings, support' },
]

const TRACTION = [
  { v: '200+', l: 'Urban farmers on the waitlist' },
  { v: '3', l: 'Tier funnel live — €500 / €50K / custom' },
  { v: '>15%', l: 'Landing-page conversion target' },
  { v: '>35%', l: 'Demo-to-preorder conversion target' },
]

const USE_OF_FUNDS = [
  { label: 'Production tooling & first batch', pct: 40 },
  { label: 'Software & AI platform', pct: 20 },
  { label: 'Team — engineering & ops', pct: 20 },
  { label: 'Certification & legal', pct: 10 },
  { label: 'Working capital', pct: 10 },
]

const ROLES = ['Angel investor', 'VC fund', 'Family office', 'Strategic / corporate', 'Other']
const TICKETS = ['€25K – €100K', '€100K – €500K', '€500K+', 'Just curious for now']

export default function InvestorsPage({ onBook, onHome }: InvestorsPageProps) {
  const [form, setForm] = useState<Partial<InvestorLead>>({
    name: '',
    email: '',
    organization: '',
    role: '',
    ticket: '',
    message: '',
    consent: false,
  })
  const [done, setDone] = useState<InvestorLead | null>(null)
  const [error, setError] = useState('')

  const set = (p: Partial<InvestorLead>) => {
    setForm((f) => ({ ...f, ...p }))
    setError('')
  }

  const valid = useMemo(
    () =>
      (form.name?.trim().length ?? 0) > 1 &&
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email ?? '') &&
      !!form.role &&
      !!form.ticket &&
      !!form.consent,
    [form],
  )

  const submit = () => {
    if (!valid) {
      setError('Please complete all required fields and accept the notice.')
      return
    }
    const lead: InvestorLead = {
      ...(form as InvestorLead),
      ref: nextInvestorRef(),
      createdAt: new Date().toISOString(),
    }
    saveInvestor(lead)
    setDone(lead)
    document.getElementById('invest-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main style={{ background: 'var(--abyss)', color: 'var(--paper)' }}>
      {/* HERO */}
      <section data-header="dark" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(80% 60% at 75% 10%, rgba(42,130,126,0.35) 0%, rgba(3,38,37,0) 60%), radial-gradient(50% 40% at 10% 90%, rgba(22,84,81,0.5) 0%, rgba(3,38,37,0) 70%)',
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
          <Reveal>
            <button onClick={onHome} className="mono mb-10 text-[0.72rem] uppercase tracking-[0.2em] opacity-60 transition-opacity hover:opacity-100">
              ← Back to aquacubes.com
            </button>
          </Reveal>
          <Reveal delay={80}>
            <p className="label-mono mb-6 flex items-center gap-3" style={{ color: 'var(--aqua)' }}>
              <span className="pulse-dot inline-block h-2 w-2 rounded-full" style={{ background: 'var(--aqua)' }} />
              For investors — seed round open
            </p>
          </Reveal>
          <Reveal delay={160}>
            <h1 className="headline-xl max-w-5xl" style={{ fontSize: 'clamp(2.6rem, 6.4vw, 5.6rem)' }}>
              Invest early in the
              <br />
              urban <span style={{ color: 'var(--tide)' }}>protein shift.</span>
            </h1>
          </Reveal>
          <Reveal delay={260}>
            <p className="mt-7 max-w-xl text-lg font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.75)' }}>
              AquaCubes turns any 0.36&nbsp;m² corner into a commercial fish farm — hardware today,
              subscription revenue tomorrow, and a pre-order model that funds its own production.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                className="btn-primary"
                onClick={() => document.getElementById('invest-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Express interest
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                  <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button onClick={() => onBook()} className="btn-ghost link-arrow" style={{ color: 'var(--aqua)' }}>
                Book an investor call
                <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                  <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY NOW */}
      <section data-header="light" className="py-24 md:py-32" style={{ background: 'var(--paper)', color: 'var(--abyss)' }}>
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Reveal>
            <p className="label-mono mb-4" style={{ color: 'var(--tide)' }}>Why now</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-xl mb-14 md:mb-20" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)' }}>
              Three currents,
              <br />
              one window.
            </h2>
          </Reveal>
          {DRIVERS.map((d, i) => (
            <Reveal key={d.n} delay={i * 100}>
              <div className="step-row grid items-start gap-4 border-t py-9 md:grid-cols-[auto_1fr_1.3fr_auto] md:gap-14 md:py-12" style={{ borderColor: 'rgba(3,38,37,0.16)' }}>
                <span className="step-numeral select-none" style={{ WebkitTextStrokeColor: 'var(--tide)', fontSize: 'clamp(4.5rem, 9vw, 8rem)' }}>{d.n}</span>
                <h3 className="font-display text-xl uppercase md:text-3xl">{d.title}</h3>
                <p className="max-w-xl text-[1.02rem] font-light leading-relaxed" style={{ color: 'rgba(3,38,37,0.75)' }}>{d.body}</p>
                <span className="mono whitespace-nowrap text-[0.7rem] uppercase tracking-[0.16em]" style={{ color: 'var(--tide)' }}>{d.meta}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* UNIT ECONOMICS */}
      <section data-header="dark" className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.3fr]">
            <div>
              <Reveal>
                <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>The model</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="headline-xl" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)' }}>
                  One cube,
                  <br />
                  three revenues.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-8 space-y-5">
                  {[
                    ['Hardware', 'Reservation fees collected months before delivery — production is pre-financed by customers.'],
                    ['Subscription', 'AI monitoring, consumables, fingerlings and harvest support on 6–24 month minimum terms.'],
                    ['Enterprise contracts', 'Custom fleets for chains, hotels and distributors — negotiated volume and service levels.'],
                  ].map(([t, b]) => (
                    <div key={t} className="border-l-2 pl-5" style={{ borderColor: 'var(--tide)' }}>
                      <p className="font-grotesk text-lg font-bold">{t}</p>
                      <p className="mt-1 text-sm font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.68)' }}>{b}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div>
              {UNIT_ECON.map((r, i) => (
                <Reveal key={r.k} delay={i * 80}>
                  <div className="grid gap-1 border-b py-6 md:grid-cols-[1.2fr_auto] md:items-baseline md:gap-8" style={{ borderColor: 'rgba(173,239,237,0.16)' }}>
                    <div>
                      <p className="text-[1.02rem] font-medium">{r.k}</p>
                      <p className="mt-1 text-sm font-light" style={{ color: 'rgba(255,253,245,0.55)' }}>{r.note}</p>
                    </div>
                    <p className="font-display text-xl md:text-2xl" style={{ color: 'var(--aqua)' }}>{r.v}</p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={200}>
                <p className="mono mt-6 text-[0.68rem] uppercase tracking-[0.16em]" style={{ color: 'rgba(255,253,245,0.4)' }}>
                  Illustrative unit economics from current pilot assumptions — full model in the data room
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* TRACTION */}
      <section data-header="light" className="py-24 md:py-32" style={{ background: 'var(--aqua)', color: 'var(--abyss)' }}>
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Reveal>
            <p className="label-mono mb-4" style={{ color: 'var(--kelp)' }}>Traction</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-xl mb-14" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)' }}>
              Pre-orders already
              <br />
              fund the first batch.
            </h2>
          </Reveal>
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4" style={{ background: 'rgba(3,38,37,0.18)' }}>
            {TRACTION.map((t, i) => (
              <Reveal key={t.l} delay={i * 90}>
                <div className="h-full p-7" style={{ background: 'var(--aqua)' }}>
                  <div className="font-display text-4xl md:text-5xl">{t.v}</div>
                  <p className="mono mt-4 text-[0.7rem] uppercase tracking-[0.14em]" style={{ color: 'rgba(3,38,37,0.65)' }}>{t.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mono mt-6 text-[0.68rem] uppercase tracking-[0.16em]" style={{ color: 'rgba(3,38,37,0.5)' }}>
              Demo placeholders — replace with your verified traction metrics before sharing
            </p>
          </Reveal>
        </div>
      </section>

      {/* USE OF FUNDS + THE RAISE */}
      <section data-header="dark" className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>Use of funds</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="headline-xl mb-12" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.4rem)' }}>
                  Where the round goes.
                </h2>
              </Reveal>
              <div className="space-y-6">
                {USE_OF_FUNDS.map((u, i) => (
                  <Reveal key={u.label} delay={i * 80}>
                    <div>
                      <div className="mb-2 flex items-baseline justify-between">
                        <span className="text-[0.95rem] font-medium">{u.label}</span>
                        <span className="mono text-sm" style={{ color: 'var(--aqua)' }}>{u.pct}%</span>
                      </div>
                      <div className="progress-shell" style={{ background: 'rgba(255,253,245,0.1)' }}>
                        <div className="progress-fill" style={{ width: `${u.pct}%` }} />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal delay={120}>
                <div className="rounded-2xl p-8 md:p-10" style={{ background: 'var(--paper)', color: 'var(--abyss)' }}>
                  <p className="label-mono mb-6" style={{ color: 'var(--kelp)' }}>The round</p>
                  <p className="font-display text-4xl uppercase md:text-5xl">Seed — €1.5M</p>
                  <p className="mt-3 text-[1.02rem] font-light leading-relaxed" style={{ color: 'rgba(3,38,37,0.72)' }}>
                    Convertible note with valuation cap and discount. Funds the first production
                    batch, certification, and the software platform through 18 months of runway.
                  </p>
                  <div className="mt-7 space-y-3 border-t pt-7" style={{ borderColor: 'rgba(3,38,37,0.12)' }}>
                    {[
                      ['Instrument', 'Convertible note'],
                      ['Valuation cap', '€10M'],
                      ['Discount', '20%'],
                      ['Minimum ticket', '€25,000'],
                      ['Target close', 'Q1 2027'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between text-sm">
                        <span style={{ color: 'rgba(3,38,37,0.6)' }}>{k}</span>
                        <span className="font-semibold">{v}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    className="btn-primary mt-8 w-full justify-center"
                    onClick={() => document.getElementById('invest-form')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Express interest
                  </button>
                  <p className="mono mt-5 text-[0.65rem] uppercase tracking-[0.14em]" style={{ color: 'rgba(3,38,37,0.45)' }}>
                    Demo terms — replace with your actual round before publishing
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* INTEREST FORM */}
      <section id="invest-form" data-header="dark" className="border-t py-24 md:py-32" style={{ borderColor: 'rgba(173,239,237,0.14)' }}>
        <div className="mx-auto max-w-[860px] px-5 md:px-10">
          {!done ? (
            <>
              <Reveal>
                <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>Express interest</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="headline-xl mb-4" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.4rem)' }}>
                  Get the deck &amp; data room.
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mb-12 max-w-xl text-[1.02rem] font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.7)' }}>
                  Tell us who you are and your indicative ticket. We reply within 48 hours with the
                  deck, the financial model, and a link to the data room.
                </p>
              </Reveal>

              <div className="space-y-9">
                <div className="grid gap-7 md:grid-cols-2">
                  <div>
                    <label className="label-mono mb-1 block opacity-70">Full name *</label>
                    <input className="field-input" placeholder="Anna Berger" value={form.name} onChange={(e) => set({ name: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-mono mb-1 block opacity-70">Email *</label>
                    <input className="field-input" type="email" placeholder="anna@fund.vc" value={form.email} onChange={(e) => set({ email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="label-mono mb-1 block opacity-70">Organization</label>
                  <input className="field-input" placeholder="Fund, family office or company (optional)" value={form.organization} onChange={(e) => set({ organization: e.target.value })} />
                </div>
                <div>
                  <label className="label-mono mb-3 block opacity-70">You are *</label>
                  <div className="flex flex-wrap gap-2.5">
                    {ROLES.map((r) => (
                      <button key={r} className={`choice-chip ${form.role === r ? 'selected' : ''}`} onClick={() => set({ role: r })}>
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label-mono mb-3 block opacity-70">Indicative ticket *</label>
                  <div className="flex flex-wrap gap-2.5">
                    {TICKETS.map((t) => (
                      <button key={t} className={`choice-chip ${form.ticket === t ? 'selected' : ''}`} onClick={() => set({ ticket: t })}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label-mono mb-1 block opacity-70">Message (optional)</label>
                  <input className="field-input" placeholder="Anything we should know — timeline, questions, intro requests…" value={form.message} onChange={(e) => set({ message: e.target.value })} />
                </div>

                <div className="flex items-start gap-4">
                  <button
                    className={`consent-box mt-0.5 ${form.consent ? 'checked' : ''}`}
                    onClick={() => set({ consent: !form.consent })}
                    aria-checked={!!form.consent}
                    role="checkbox"
                  >
                    <span className="consent-dot" />
                  </button>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.7)' }}>
                    I agree to be contacted about this round and understand that this page is
                    informational only — it is not an offer to sell securities, and any investment
                    happens solely through signed definitive documents. *
                  </p>
                </div>

                <div className="rounded-xl p-5 text-sm font-light leading-relaxed" style={{ background: 'rgba(173,239,237,0.08)', color: 'rgba(255,253,245,0.65)' }}>
                  <span className="label-mono mb-2 block" style={{ color: 'var(--aqua)' }}>Demo note</span>
                  This form stores interest locally in the browser only. In production, route it into
                  your CRM (e.g. the systeme.io pipeline) and trigger the deck email automatically.
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs" style={{ color: '#ff9d7a' }}>{error}</p>
                  <button onClick={submit} className="btn-primary" style={!valid ? { opacity: 0.75 } : undefined}>
                    Request the deck
                    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
                      <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div>
              <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>Interest registered</p>
              <h2 className="headline-xl" style={{ fontSize: 'clamp(2rem, 4.6vw, 3.4rem)' }}>Thank you, {done.name.split(' ')[0]}.</h2>
              <div className="mt-10 rounded-2xl p-7" style={{ background: 'rgba(173,239,237,0.08)', border: '1px solid rgba(173,239,237,0.2)' }}>
                <p className="label-mono mb-4 opacity-70">Your investor reference</p>
                <p className="mono text-2xl font-medium" style={{ color: 'var(--glow)' }}>{done.ref}</p>
                <p className="mt-4 text-sm font-light leading-relaxed opacity-75">
                  We'll reply to <span style={{ color: 'var(--aqua)' }}>{done.email}</span> within 48
                  hours with the deck, the operating model and data-room access. Quote your
                  reference in any correspondence.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="mono rounded-full px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em]" style={{ background: 'rgba(173,239,237,0.12)', color: 'var(--aqua)' }}>
                    {done.role}
                  </span>
                  <span className="mono rounded-full px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em]" style={{ background: 'rgba(173,239,237,0.12)', color: 'var(--aqua)' }}>
                    {done.ticket}
                  </span>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <button onClick={() => onBook(done.ref)} className="btn-primary">
                  Book an investor call now
                </button>
                <button onClick={onHome} className="btn-ghost link-arrow" style={{ color: 'var(--aqua)' }}>
                  Back to the site
                  <svg className="arrow" width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden>
                    <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* disclaimer */}
      <section data-header="dark" className="pb-16">
        <div className="mx-auto max-w-[860px] px-5 md:px-10">
          <p className="text-xs font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.4)' }}>
            Disclaimer: This page is for informational purposes only and does not constitute an
            offer, invitation or recommendation to buy or sell securities, or a solicitation of an
            offer to buy securities, in any jurisdiction. Any investment will be made exclusively
            pursuant to definitive legal documents. Figures shown are illustrative placeholders for
            demonstration and must not be relied upon.
          </p>
        </div>
      </section>
    </main>
  )
}
