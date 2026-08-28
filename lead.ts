export type Tier = 'starter' | 'growth' | 'enterprise'

export interface Lead {
  name: string
  email: string
  phone: string
  company: string
  city: string
  tierChoice: Tier | ''
  quantity: number
  timeline: string
  location: string
  budget: string
  source: string
  consent: boolean
  tier: Tier
  score: number
  ucid: string
  createdAt: string
}

export const TIER_INFO: Record<
  Tier,
  {
    label: string
    cubes: string
    kaution: string
    kautionValue: number
    term: string
    blurb: string
    cta: string
  }
> = {
  starter: {
    label: 'Starter',
    cubes: '1 AquaCube',
    kaution: '€500',
    kautionValue: 500,
    term: '6-month minimum',
    blurb:
      'Perfect for first-time farmers, hobbyists and small restaurants. Grow and sell one full harvest cycle.',
    cta: 'Reserve 1 Cube — €500',
  },
  growth: {
    label: 'Growth',
    cubes: '10 AquaCubes',
    kaution: '€50,000',
    kautionValue: 50000,
    term: '24-month minimum',
    blurb:
      'For serious entrepreneurs and food businesses ready to scale: 10 cubes at €5,000 reservation per cube.',
    cta: 'Reserve 10 Cubes — €50,000',
  },
  enterprise: {
    label: 'Enterprise',
    cubes: 'Custom volume',
    kaution: 'Custom',
    kautionValue: 0,
    term: 'Custom contract',
    blurb:
      'For food chains, hotels, institutional buyers and distributors. A dedicated advisor takes over immediately.',
    cta: 'Talk to an Advisor',
  },
}

/** Scoring per the AquaCubes lead matrix (max ~100). */
export function scoreLead(l: Partial<Lead>): number {
  let s = 0
  if (l.timeline === 'immediately') s += 30
  else if (l.timeline === '3months') s += 20
  else if (l.timeline === '6months') s += 10

  if (l.budget === 'over100k') s += 30
  else if (l.budget === '10k-100k') s += 20
  else if (l.budget === '1k-10k') s += 15
  else if (l.budget === 'under1k') s += 10

  if (l.location === 'yes') s += 20
  else if (l.location === 'soon') s += 10

  const q = l.quantity ?? 0
  if (q >= 10) s += 30
  else if (q >= 2) s += 15
  else if (q === 1) s += 5

  if (l.tierChoice === 'enterprise') s += 25

  if (l.email && !/@(gmail|yahoo|outlook|hotmail|web|gmx)\./i.test(l.email)) s += 10

  return Math.min(100, s)
}

/** Tier routing: explicit choice and budget signals first; bulk quantity upgrades to Growth. */
export function routeTier(l: Partial<Lead>): Tier {
  if (l.tierChoice === 'enterprise' || l.budget === 'over100k') return 'enterprise'
  if (l.tierChoice === 'growth') return 'growth'
  if ((l.quantity ?? 0) >= 10) return 'growth'
  return 'starter'
}

export function makeUcid(seq: number): string {
  const year = new Date().getFullYear()
  return `AQB-${year}-${String(seq).padStart(5, '0')}`
}

export function scoreLabel(score: number): { label: string; tone: string } {
  if (score >= 80) return { label: 'HOT', tone: '#ff9d7a' }
  if (score >= 50) return { label: 'WARM', tone: '#ffd97a' }
  if (score >= 20) return { label: 'COOL', tone: '#adefed' }
  return { label: 'COLD', tone: '#8fb8b6' }
}

const KEY = 'aquacubes_lead'
const SEQ_KEY = 'aquacubes_ucid_seq'

export function saveLead(l: Lead) {
  try {
    localStorage.setItem(KEY, JSON.stringify(l))
  } catch {
    /* storage unavailable */
  }
}

export function nextUcid(): string {
  try {
    const cur = Number(localStorage.getItem(SEQ_KEY) || '426') + 1
    localStorage.setItem(SEQ_KEY, String(cur))
    return makeUcid(cur)
  } catch {
    return makeUcid(427)
  }
}

export function loadLead(): Lead | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Lead) : null
  } catch {
    return null
  }
}

export interface Booking {
  dateISO: string
  time: string
  ucid: string
}

export function saveBooking(b: Booking) {
  try {
    localStorage.setItem('aquacubes_booking', JSON.stringify(b))
  } catch {
    /* noop */
  }
}

/* ---------- investor interest ---------- */

export interface InvestorLead {
  name: string
  email: string
  organization: string
  role: string
  ticket: string
  message: string
  consent: boolean
  ref: string
  createdAt: string
}

export function nextInvestorRef(): string {
  const year = new Date().getFullYear()
  try {
    const cur = Number(localStorage.getItem('aquacubes_inv_seq') || '11') + 1
    localStorage.setItem('aquacubes_inv_seq', String(cur))
    return `AQB-INV-${year}-${String(cur).padStart(3, '0')}`
  } catch {
    return `AQB-INV-${year}-012`
  }
}

export function saveInvestor(l: InvestorLead) {
  try {
    localStorage.setItem('aquacubes_investor', JSON.stringify(l))
  } catch {
    /* noop */
  }
}
