import { useMemo, useState } from 'react'
import { loadLead, saveBooking } from '@/lib/lead'

interface BookingFlowProps {
  ucid?: string
  onClose: () => void
}

const TIMES = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30']

export default function BookingFlow({ ucid, onClose }: BookingFlowProps) {
  const days = useMemo(() => {
    const out: { d: Date; label: string; weekday: string }[] = []
    const d = new Date()
    while (out.length < 7) {
      d.setDate(d.getDate() + 1)
      const dow = d.getDay()
      if (dow === 0 || dow === 6) continue // weekdays only
      out.push({
        d: new Date(d),
        label: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
        weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
      })
    }
    return out
  }, [])

  const [dayIdx, setDayIdx] = useState(0)
  const [time, setTime] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const lead = loadLead()
  const ref = ucid ?? lead?.ucid ?? '—'

  const confirm = () => {
    if (!time) return
    saveBooking({ dateISO: days[dayIdx].d.toISOString(), time, ucid: ref })
    setDone(true)
  }

  return (
    <div className="overlay-view">
      <div className="mx-auto max-w-[860px] px-5 py-8 md:px-10 md:py-12">
        <div className="mb-10 flex items-center justify-between">
          <span className="font-grotesk text-lg font-extrabold" style={{ fontStretch: '118%' }}>
            AquaCubes<span style={{ color: 'var(--tide)' }}>.</span>
          </span>
          <button onClick={onClose} className="mono text-[0.72rem] uppercase tracking-[0.2em] opacity-70 transition-opacity hover:opacity-100">
            Close ✕
          </button>
        </div>

        {!done ? (
          <>
            <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>Free · 30 minutes · video call or demo</p>
            <h2 className="font-display text-3xl uppercase md:text-5xl">Book a discovery call.</h2>
            <p className="mt-5 max-w-lg text-[1.02rem] font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.72)' }}>
              One call, your choice: a video consultation on goals, timeline and pricing — or a
              live walkthrough of the AquaCube system. Tell us in the call which you prefer.
            </p>

            <div className="mt-12">
              <p className="label-mono mb-4 opacity-70">Pick a day</p>
              <div className="flex flex-wrap gap-3">
                {days.map((d, i) => (
                  <button key={d.d.toISOString()} className={`day-chip ${dayIdx === i ? 'selected' : ''}`} onClick={() => setDayIdx(i)}>
                    <span className="block text-xs opacity-70">{d.weekday}</span>
                    <span className="block font-semibold">{d.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="label-mono mb-4 opacity-70">Pick a time (CET)</p>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
                {TIMES.map((t) => (
                  <button key={t} className={`slot-chip ${time === t ? 'selected' : ''}`} onClick={() => setTime(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 flex items-center justify-between">
              <p className="mono text-[0.7rem] uppercase tracking-[0.16em] opacity-50">
                Ref: {ref}
              </p>
              <button onClick={confirm} className="btn-primary" style={!time ? { opacity: 0.6 } : undefined}>
                {time ? `Confirm — ${days[dayIdx].label}, ${time}` : 'Choose a time'}
              </button>
            </div>

            <div className="mt-10 rounded-xl p-5 text-sm font-light leading-relaxed" style={{ background: 'rgba(173,239,237,0.08)', color: 'rgba(255,253,245,0.65)' }}>
              <span className="label-mono mb-2 block" style={{ color: 'var(--aqua)' }}>Demo note</span>
              This scheduler is a front-end stand-in. In production, embed your Calendly / Acuity
              event here — the blueprint's "Discovery Call" event type — and let its webhooks update
              the systeme.io pipeline.
            </div>
          </>
        ) : (
          <div>
            <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>Confirmed</p>
            <h2 className="font-display text-3xl uppercase md:text-5xl">See you soon.</h2>
            <div className="mt-10 max-w-lg rounded-2xl p-7" style={{ background: 'rgba(173,239,237,0.08)', border: '1px solid rgba(173,239,237,0.2)' }}>
              <div className="flex items-baseline justify-between">
                <p className="font-grotesk text-2xl font-bold">Discovery Call</p>
                <p className="mono text-[0.7rem] uppercase tracking-wide opacity-60">30 min · Google Meet</p>
              </div>
              <p className="mt-4 text-lg font-light">
                {days[dayIdx].d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} at {time} CET
              </p>
              <p className="mono mt-5 text-[0.72rem] uppercase tracking-[0.16em]" style={{ color: 'var(--aqua)' }}>
                Your reference: {ref}
              </p>
              <p className="mt-4 text-sm font-light opacity-70">
                A calendar invite and reminder (24h + 1h before) would be sent automatically by the
                connected booking tool. Bring your questions — we'll bring the fish facts.
              </p>
            </div>
            <button onClick={onClose} className="btn-ghost link-arrow mt-10" style={{ color: 'var(--aqua)' }}>
              Back to site
              <svg className="arrow" width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden>
                <path d="M1 6h15m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
