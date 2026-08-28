import Reveal from '@/components/Reveal'

const FEATURES = [
  {
    k: 'Recirculating system',
    v: '90%',
    d: 'of the water is filtered and reused continuously. Top up occasionally — no plumbing, no drain.',
  },
  {
    k: 'App-controlled AI',
    v: '24/7',
    d: 'Temperature, pH, oxygen and feeding are monitored and adjusted automatically. Alerts only when it matters.',
  },
  {
    k: 'Clean chemistry',
    v: '0',
    d: 'antibiotics and chemicals. Just fish, plants, and a balanced bio-filter doing the work.',
  },
  {
    k: 'Footprint',
    v: '0.36m²',
    d: 'per cube. Fits a restaurant corner, a garage or a balcony. Stack up to scale.',
  },
]

export default function Product() {
  return (
    <section data-header="dark" className="py-28 md:py-36" style={{ background: 'var(--abyss)', color: 'var(--paper)' }}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid items-start gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="label-mono mb-4" style={{ color: 'var(--aqua)' }}>
                Inside the cube
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="headline-xl" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.2rem)' }}>
                A farm the size
                <br />
                of a <span style={{ color: 'var(--tide)' }}>fridge.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.72)' }}>
                Each AquaCube raises up to 25&nbsp;kg of tilapia per cycle while herbs grow on the
                nutrient-rich outflow. Plug it in, add fingerlings, watch it farm.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-px sm:grid-cols-2" style={{ background: 'rgba(173,239,237,0.16)' }}>
              {FEATURES.map((f, i) => (
                <Reveal key={f.k} delay={i * 100}>
                  <div className="h-full p-6" style={{ background: 'var(--abyss)' }}>
                    <div className="font-display text-3xl md:text-4xl" style={{ color: 'var(--aqua)' }}>
                      {f.v}
                    </div>
                    <div className="label-mono mt-3" style={{ color: 'rgba(211,255,254,0.6)' }}>
                      {f.k}
                    </div>
                    <p className="mt-3 text-sm font-light leading-relaxed" style={{ color: 'rgba(255,253,245,0.68)' }}>
                      {f.d}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Reveal>
              <div className="img-frame">
                <img src="/images/lifestyle-restaurant.png" alt="AquaCube on a restaurant counter while a chef plates fresh fish" className="w-full object-cover" />
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Reveal delay={120}>
                <div className="img-frame">
                  <img src="/images/harvest.png" alt="Freshly harvested tilapia held in front of an AquaCube" className="h-full w-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="img-frame">
                  <img src="/images/app-control.png" alt="AquaCubes app controlling the farm from a phone" className="h-full w-full object-cover" />
                </div>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <p className="mono text-[0.7rem] uppercase tracking-[0.2em]" style={{ color: 'rgba(173,239,237,0.5)' }}>
                From cube to plate in under 20 steps — literally.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
