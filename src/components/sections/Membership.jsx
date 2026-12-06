import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { gsap } from '../../lib/gsap'

const EASE = [0.16, 1, 0.3, 1]

const TIERS = [
  {
    index: '01',
    name: 'Entry',
    tagline: 'Begin at your own pace.',
    price: '$180',
    period: '/mo',
    features: [
      'Access to open-floor hours',
      '2 coached sessions per week',
      'Movement assessment on joining',
      'App-based session tracking',
    ],
    cta: 'Join Entry',
  },
  {
    index: '02',
    name: 'Devoted',
    tagline: 'For those training with intent.',
    price: '$260',
    period: '/mo',
    features: [
      'Unlimited coached sessions',
      'Personalized programming, revised monthly',
      'Priority booking across all class types',
      'Quarterly recovery & mobility assessment',
      'Direct coach messaging',
    ],
    cta: 'Join Devoted',
  },
  {
    index: '03',
    name: 'Founding',
    tagline: 'Shape the floor itself.',
    price: 'By Invitation',
    period: '',
    features: [
      'Everything in Devoted',
      'Founding-member events & off-schedule access',
      'Input on programming and studio direction',
      'A permanent rate, held for life',
    ],
    cta: 'Request Invitation',
  },
]

export default function Membership() {
  const [activeIndex, setActiveIndex] = useState(1)
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const activeTier = TIERS[activeIndex]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 32 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="membership"
      data-aos="fade-up"
      className="section-rhythm relative w-full min-h-screen bg-ink px-6 md:px-14 flex flex-col justify-between overflow-x-clip"
    >
      {/* Index Marker */}
      <div className="font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase mb-14">
        Membership
      </div>

      {/* Top Editorial Header */}
      <div
        ref={headerRef}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20 md:mb-28"
      >
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="font-display uppercase leading-[0.88] tracking-tight text-ash text-5xl sm:text-7xl lg:text-8xl"
        >
          Standing On
          <br />
          <span className="text-signal">The Floor</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
          className="font-body text-sm text-ash/55 leading-relaxed max-w-sm lg:text-right"
        >
          We keep cohorts small on purpose. Choose how deeply you want to train. Every tier shares the same floor, the same coaches, and no crowds.
        </motion.p>
      </div>

      {/* Unconventional Editorial Tier Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-start my-auto">
        {/* Left: Massive Typographic Tier Selector (No Cards or Borders) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-3 sm:gap-4">
          {TIERS.map((tier, i) => {
            const isSelected = activeIndex === i
            return (
              <button
                key={tier.name}
                type="button"
                onClick={() => setActiveIndex(i)}
                className="group relative flex items-baseline gap-5 sm:gap-8 text-left cursor-pointer focus:outline-none"
              >
                <span
                  className={`font-body text-xs tracking-[0.25em] transition-colors duration-300 ${
                    isSelected ? 'text-signal' : 'text-ash/30 group-hover:text-ash/60'
                  }`}
                >
                  {tier.index}
                </span>

                <span className="relative inline-block">
                  <span
                    className={`font-display uppercase text-5xl sm:text-7xl xl:text-8xl leading-[0.92] tracking-tight transition-colors duration-500 ${
                      isSelected
                        ? 'text-ash'
                        : 'text-ash/20 group-hover:text-ash/55'
                    }`}
                  >
                    {tier.name}
                  </span>

                  {isSelected && (
                    <motion.span
                      layoutId="membershipActiveRule"
                      transition={{ duration: 0.55, ease: EASE }}
                      className="block h-[2px] w-full bg-signal mt-1"
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* Right: Active Tier Editorial Readout & Privileges */}
        <div className="lg:col-span-5 lg:pt-4 min-h-[320px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p
                  className="font-serif italic text-ash/65 text-xl sm:text-2xl"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {activeTier.tagline}
                </p>

                <div className="font-display uppercase text-ash text-3xl sm:text-4xl leading-none">
                  {activeTier.price}
                  {activeTier.period && (
                    <span className="font-body text-xs tracking-[0.2em] text-ash/40 ml-1">
                      {activeTier.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3.5 pt-2">
                {activeTier.features.map((feature, idx) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
                    className="flex items-start gap-3 font-body text-sm text-ash/70 leading-snug"
                  >
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-2 shrink-0 bg-signal" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  to="/coming-soon"
                  className="group/cta inline-flex items-center gap-4 font-body text-xs tracking-[0.25em] uppercase text-ash hover:text-signal transition-colors duration-300 cursor-pointer"
                >
                  <span>{activeTier.cta}</span>
                  <span className="inline-block w-10 h-[1px] bg-ash/40 group-hover/cta:w-16 group-hover/cta:bg-signal transition-all duration-400" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Unbordered Fine Print */}
      <p className="font-body text-[11px] tracking-[0.12em] text-ash/30 mt-20">
        Cohorts are capped and reopen quarterly. Founding memberships are extended by invitation only.
      </p>
    </section>
  )
}