import { useCallback, useState } from 'react'
import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import TrustBar from '@/sections/TrustBar'
import HowItWorks from '@/sections/HowItWorks'
import Product from '@/sections/Product'
import Tiers from '@/sections/Tiers'
import Faq from '@/sections/Faq'
import CtaFooter from '@/sections/CtaFooter'
import InvestorsPage from '@/sections/InvestorsPage'
import ReserveFlow from '@/components/ReserveFlow'
import BookingFlow from '@/components/BookingFlow'
import type { Tier } from '@/lib/lead'

type View =
  | { kind: 'site' }
  | { kind: 'investors' }
  | { kind: 'reserve'; presetTier?: Tier | null }
  | { kind: 'book'; ucid?: string }

export default function App() {
  const [view, setView] = useState<View>({ kind: 'site' })

  const openReserve = useCallback((presetTier?: Tier) => {
    setView({ kind: 'reserve', presetTier: presetTier ?? null })
  }, [])
  const openBook = useCallback((ucid?: string) => {
    setView({ kind: 'book', ucid })
  }, [])
  const closeOverlay = useCallback(() => setView({ kind: 'site' }), [])

  const goHome = useCallback((sectionId?: string) => {
    setView({ kind: 'site' })
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (sectionId) {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      })
    })
  }, [])

  const goInvestors = useCallback(() => {
    setView({ kind: 'investors' })
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <>
      <Header
        onReserve={() => openReserve()}
        onBook={() => openBook()}
        onInvestors={goInvestors}
        onHome={goHome}
      />

      {view.kind === 'investors' ? (
        <InvestorsPage onBook={openBook} onHome={() => goHome()} />
      ) : (
        <main id="top">
          <Hero onReserve={() => openReserve()} onBook={() => openBook()} />
          <TrustBar />
          <HowItWorks onReserve={() => openReserve()} />
          <Product />
          <Tiers onReserve={(t) => openReserve(t)} onBook={() => openBook()} />
          <Faq />
          <CtaFooter onReserve={() => openReserve()} onBook={() => openBook()} onInvestors={goInvestors} />
        </main>
      )}

      {view.kind === 'reserve' && (
        <ReserveFlow
          presetTier={view.presetTier}
          onClose={closeOverlay}
          onBook={(ucid) => setView({ kind: 'book', ucid })}
        />
      )}
      {view.kind === 'book' && <BookingFlow ucid={view.ucid} onClose={closeOverlay} />}
    </>
  )
}
