import { useMemo, useState } from 'react'
import {
  TIER_INFO,
  nextUcid,
  routeTier,
  saveLead,
  scoreLabel,
  scoreLead,
  type Lead,
  type Tier,
} from '@/lib/lead'

interface ReserveFlowProps {
  presetTier?: Tier | null
  onClose: () => void
  onBook: (ucid: string) => void
}

const TIMELINES = [
  { v: 'immediately', label: 'Immediately (within 30 days)' },
  { v: '3months', label: 'Within 3 months' },
  { v: '6months', label: 'Within 6 months' },
  { v: 'exploring', label: 'Just exploring' },
]
const LOCATIONS = [
  { v: 'yes', label: 'Yes, ready' },
  { v: 'soon', label: 'Soon' },
  { v: 'no', label: 'Not yet' },
]
const BUDGETS = [
  { v: 'under1k', label: 'Under €1,000' },
  { v: '1k-10k', label: '€1,000 – €10,000' },
  { v: '10k-100k', label: '€10,000 – €100,000' },
  { v: 'over100k', label: 'Over €100,000' },
]
const SOURCES = ['Google search', 'Instagram / social media', 'A friend or farmer', 'Restaurant / trade fair', 'Press article', 'Other']

export default function ReserveFlow({ presetTier, onClose, onBook }: ReserveFlowProps) {
  const [step, setStep] = useState(0) // 0,1,2 = form steps · 3 = result
  const [error, setError] = useState('')
  const [form, setForm] = useState<Partial<Lead>>({
    name: '',
    email: '',
    phone: '',
    company: '',
    city: '',
    tierChoice: presetTier ?? '',
    quantity: presetTier === 'growth' ? 10 : 1,
    timeline: '',
    location: '',
    budget: '',
    source: '',
    consent: false,
  })
  const [result, setResult] = useState<Lead | null>(null)

  const set = (patch: Partial<Lead>) => {
    setForm((f) => ({ ...f, ...patch }))
    setError('')
  }

  const stepValid = useMemo(() => {
    if (step === 0) {
      return (
        (form.name?.trim().length ?? 0) > 1 &&
        /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email ?? '') &&
        (form.phone?.trim().length ?? 0) > 4 &&
        (form.city?.trim().length ?? 0) > 1
      )
    }
    if (step === 1) {
      return !!form.tierChoice && !!form.timeline && !!form.location && !!form.budget && (form.quantity ?? 0) >= 1
    }
    if (step === 2) {
      return !!form.source && !!form.consent
    }
    return true
  }, [step, form])

  const submit = () => {
    const tier = routeTier(form)
    const score = scoreLead(form)
    const lead: Lead = {
      ...(form as Lead),
      tier,
      score,
      ucid: nextUcid(),
      createdAt: new Date().toISOString(),
    }
    saveLead(lead)
    setResult(lead)
    setStep(3)
  }

  const next = () => {
    if (!stepValid) {
      setError('Please complete the highlighted fields to continue.')
      return
    }
    if (step < 2) setStep(step + 1)
    else submit()
  }

  const info = result ? TIER_INFO[result.tier] : null
  const score = result ? scoreLabel(result.score) : null

  return (
    <div className="overlay-view">
      <div className="mx-auto max-w-[860px] px-5 py-8 md:px-10 md:py-12">
        {/* top bar */}
        <div className="mb-10 flex items-center justify-between">
          <span className="font-grotesk text-lg font-extrabold" style={{ fontStretch: '118%' }}>
            AquaCubes<span style={{ color: 'var(--tide)' }}>.</span>
          </span>
          <button
            onClick={onClose}
            className="mono text-[0.72rem] uppercase tracking-[0.2em] opacity-70 transition-opacity hover:opacity-100"
          >
            Close ✕
          </button>
        </div>

        {step < 3 && (
          <>
            <div className="mb-3 flex items-baseline justify-between">
              <p className="label-mono" style={{ color: 'var(--aqua)' }}>
                Step {step + 1} of 3 — {['Who are you?', 'Your farming goals', 'Final details'][step]}
              </p>
              <p className="mono text-[0.7rem] opacity-50">~60 seconds</p>
            </div>
            <div className="progress-shell mb-12">
              <div className="progress-fill" style={{ width: `${((step + 1) / 3) * 100}%` }} />
            </div>
          </>
        )}

        {/* STEP 1 — contact */}
        {step === 0 && (
          <div className="space-y-8">
            <h2 className="font-display text-3xl uppercase md:text-5xl">Let's get you registered.</h2>
            <div className="grid gap-7 md:grid-cols-2">
              <div>
                <label className="label-mono mb-1 block opacity-70">Full name *</label>
                <input className="field-input" placeholder="Maria Schneider" value={form.name} onChange={(e) => set({ name: e.target.value })} />
              </div>
              <div>
                <label className="label-mono mb-1 block opacity-70">Email *</label>
                <input className="field-input" type="email" placeholder="maria@restaurant.de" value={form.email} onChange={(e) => set({ email: e.target.value })} />
              </div>
              <div>
                <label className="label-mono mb-1 block opacity-70">Phone *</label>
                <input className="field-input" type="tel" placeholder="+49 170 000 0000" value={form.phone} onChange={(e) => set({ phone: e.target.value })} />
              </div>
              <div>
                <label className="label-mono mb-1 block opacity-70">City / Country *</label>
                <input className="field-input" placeholder="Berlin, Germany" value={form.city} onChange={(e) => set({ city: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="label-mono mb-1 block opacity-70">Company (if applicable)</label>
                <input className="field-input" placeholder="Restaurant Zur Forelle GmbH" value={form.company} onChange={(e) => set({ company: e.target.value })} />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 — goals */}
        {step === 1 && (
          <div className="space-y-10">
            <h2 className="font-display text-3xl uppercase md:text-5xl">What are you building?</h2>

            <div>
              <label className="label-mono mb-3 block opacity-70">Which best describes you? *</label>
              <div className="flex flex-col gap-3 md:flex-row">
                {(['starter', 'growth', 'enterprise'] as Tier[]).map((t) => (
                  <button
                    key={t}
                    className={`choice-chip flex-1 ${form.tierChoice === t ? 'selected' : ''}`}
                    onClick={() => set({ tierChoice: t, quantity: t === 'growth' ? 10 : t === 'starter' ? 1 : form.quantity })}
                  >
                    <span className="block font-semibold">{TIER_INFO[t].label}</span>
                    <span className="block text-xs opacity-75">
                      {t === 'starter' && 'New to farming — test 1 cube'}
                      {t === 'growth' && 'Ready for a serious urban farm'}
                      {t === 'enterprise' && 'I represent a business / institution'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <label className="label-mono mb-3 block opacity-70">How many AquaCubes? *</label>
                <div className="flex items-center gap-4">
                  <button className="choice-chip px-5" onClick={() => set({ quantity: Math.max(1, (form.quantity ?? 1) - 1) })}>−</button>
                  <span className="font-display w-16 text-center text-3xl">{form.quantity}</span>
                  <button className="choice-chip px-5" onClick={() => set({ quantity: (form.quantity ?? 1) + 1 })}>+</button>
                  {(form.quantity ?? 0) >= 10 && (
                    <span className="mono text-[0.68rem] uppercase tracking-wide" style={{ color: 'var(--aqua)' }}>
                      Bulk → Growth / Enterprise
                    </span>
                  )}
                </div>
              </div>
              <div>
                <label className="label-mono mb-3 block opacity-70">When do you plan to start? *</label>
                <div className="flex flex-wrap gap-2.5">
                  {TIMELINES.map((t) => (
                    <button key={t.v} className={`choice-chip ${form.timeline === t.v ? 'selected' : ''}`} onClick={() => set({ timeline: t.v })}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label-mono mb-3 block opacity-70">Do you have a location ready? *</label>
                <div className="flex flex-wrap gap-2.5">
                  {LOCATIONS.map((l) => (
                    <button key={l.v} className={`choice-chip ${form.location === l.v ? 'selected' : ''}`} onClick={() => set({ location: l.v })}>
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label-mono mb-3 block opacity-70">Estimated budget? *</label>
                <div className="flex flex-wrap gap-2.5">
                  {BUDGETS.map((b) => (
                    <button key={b.v} className={`choice-chip ${form.budget === b.v ? 'selected' : ''}`} onClick={() => set({ budget: b.v })}>
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 — final */}
        {step === 2 && (
          <div className="space-y-10">
            <h2 className="font-display text-3xl uppercase md:text-5xl">Almost there.</h2>
            <div>
              <label className="label-mono mb-3 block opacity-70">How did you hear about us? *</label>
              <div className="flex flex-wrap gap-2.5">
                {SOURCES.map((s) => (
                  <button key={s} className={`choice-chip ${form.source === s ? 'selected' : ''}`} onClick={() => set({ source: s })}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <button
                className={`consent-box mt-0.5 ${form.consent ? 'checked' : ''}`}
                onClick={() => set({ consent: !form.consent })}
                aria-checked={form.consent}
                role="checkbox"
              >
                <span className="consent-dot" />
              </button>
              <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.75)' }}>
                I agree to receive communications from AquaCubes and I understand the Kaution terms:
                the reservation fee holds my production slot and converts into my security deposit
                on delivery. 14-day withdrawal right applies for consumers. *
              </p>
            </div>

            <div className="rounded-xl p-5 text-sm font-light leading-relaxed" style={{ background: 'rgba(173,239,237,0.08)', color: 'rgba(255,253,245,0.7)' }}>
              <span className="label-mono mb-2 block" style={{ color: 'var(--aqua)' }}>Demo note</span>
              This is a front-end demo: your answers stay in this browser and no payment is
              processed. In production this form feeds the systeme.io workflow and Stripe / PayPal
              checkout from your automation blueprint.
            </div>
          </div>
        )}

        {/* RESULT */}
        {step === 3 && result && info && score && (
          <div>
            <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>
              Registration complete
            </p>
            <h2 className="font-display text-3xl uppercase md:text-5xl">
              {result.tier === 'enterprise' ? (
                <>Your advisor is on it.</>
              ) : (
                <>
                  You're a <span style={{ color: 'var(--aqua)' }}>{info.label}</span> fit.
                </>
              )}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1fr]">
              {/* reference card */}
              <div className="rounded-2xl p-7" style={{ background: 'rgba(173,239,237,0.08)', border: '1px solid rgba(173,239,237,0.2)' }}>
                <p className="label-mono mb-4 opacity-70">Your customer reference</p>
                <p className="mono text-2xl font-medium" style={{ color: 'var(--glow)' }}>{result.ucid}</p>
                <p className="mt-3 text-sm font-light opacity-70">
                  Quote this ID in all emails, calls and payments. A confirmation is on its way to{' '}
                  <span style={{ color: 'var(--aqua)' }}>{result.email}</span>.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="mono rounded-full px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em]" style={{ background: 'rgba(173,239,237,0.12)', color: score.tone }}>
                    Lead score {result.score} · {score.label}
                  </span>
                </div>
              </div>

              {/* tier card */}
              <div className="rounded-2xl p-7" style={{ background: 'var(--paper)', color: 'var(--abyss)' }}>
                <div className="flex items-baseline justify-between">
                  <p className="font-display text-2xl uppercase">{info.label}</p>
                  <p className="mono text-[0.7rem] uppercase tracking-wide" style={{ color: 'var(--tide)' }}>
                    {info.cubes}
                  </p>
                </div>
                <p className="mt-3 text-sm font-light leading-relaxed" style={{ color: 'rgba(3,38,37,0.72)' }}>
                  {info.blurb}
                </p>
                <div className="mt-5 space-y-2 border-t pt-5" style={{ borderColor: 'rgba(3,38,37,0.12)' }}>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'rgba(3,38,37,0.6)' }}>Reservation fee (Kaution)</span>
                    <span className="font-semibold">{info.kaution}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'rgba(3,38,37,0.6)' }}>Subscription</span>
                    <span className="font-semibold">{info.term}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'rgba(3,38,37,0.6)' }}>Converts to deposit</span>
                    <span className="font-semibold">On delivery day</span>
                  </div>
                </div>

                {result.tier === 'enterprise' ? (
                  <div className="mt-6">
                    <p className="text-sm font-medium" style={{ color: 'var(--kelp)' }}>
                      A senior advisor will call you within 24 hours. Want to skip the queue?
                    </p>
                    <button onClick={() => onBook(result.ucid)} className="btn-primary mt-4 w-full justify-center">
                      Book Enterprise discovery call
                    </button>
                  </div>
                ) : (
                  <div className="mt-6">
                    <button className="btn-primary w-full justify-center" onClick={() => alert(`Demo checkout — connect your Stripe / PayPal payment link here (systeme.io ${info.label} product).`)}>
                      {info.cta}
                    </button>
                    <button onClick={() => onBook(result.ucid)} className="btn-ghost link-arrow mt-4 w-full justify-center" style={{ color: 'var(--kelp)' }}>
                      Or book a free discovery call first
                      <svg className="arrow" width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden>
                        <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <p className="mono mt-10 text-[0.7rem] uppercase tracking-[0.16em] opacity-50">
              Next: confirmation email · contract preview · onboarding checklist
            </p>
          </div>
        )}

        {/* nav buttons */}
        {step < 3 && (
          <div className="mt-12 flex items-center justify-between">
            <button
              onClick={() => (step === 0 ? onClose() : setStep(step - 1))}
              className="btn-ghost link-arrow"
              style={{ color: 'rgba(255,253,245,0.7)' }}
            >
              <svg className="arrow" width="16" height="11" viewBox="0 0 18 12" fill="none" style={{ transform: 'scaleX(-1)' }} aria-hidden>
                <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back
            </button>
            <div className="text-right">
              {error && <p className="mb-2 text-xs" style={{ color: '#ff9d7a' }}>{error}</p>}
              <button
                onClick={next}
                className="btn-primary"
                style={!stepValid ? { opacity: 0.75 } : undefined}
              >
                {step === 2 ? 'Get my reference →' : 'Continue'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
