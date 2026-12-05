import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AOS from 'aos'
import { gsap } from '../../lib/gsap'
import fullStrengthImage from '../../assets/images/full-strength.jpg'
import deepMobilityImage from '../../assets/images/deep-mobility.jpg'
import activeRecoveryImage from '../../assets/images/active-recovery.jpg'
import peakPerformanceImage from '../../assets/images/peak-performance.jpg'
import {
  BarbellIcon,
  StretchIcon,
  PulseIcon,
  BoltIcon,
  ChevronDown,
} from '../ui/Icons'

const EASE = [0.16, 1, 0.3, 1]
const AUTO_CYCLE_MS = 4500

const PILLARS = [
  {
    id: 'strength',
    num: '01',
    label: 'FULL STRENGTH',
    code: 'FORCE / BARBELL',
    accent: '#aa061b',
    Icon: BarbellIcon,
    image: fullStrengthImage,
    imageAlt: 'Woman performing a controlled barbell lift in a dark studio',
    statement: 'Unapologetic iron. Controlled power under load.',
    detail: 'Compound lifts, tempo control, and progressive overload built for real athletic poise.',
  },
  {
    id: 'mobility',
    num: '02',
    label: 'DEEP MOBILITY',
    code: 'RANGE / JOINT',
    accent: '#aa061b',
    Icon: StretchIcon,
    image: deepMobilityImage,
    imageAlt: 'Woman moving through a deep joint mobility flow',
    statement: 'End-range control without stiffness or compromise.',
    detail: 'Active articular rotation and loaded flexibility so strength translates everywhere.',
  },
  {
    id: 'recovery',
    num: '03',
    label: 'ACTIVE RECOVERY',
    code: 'RESTORE / BREATH',
    accent: '#235F45',
    Icon: PulseIcon,
    image: activeRecoveryImage,
    imageAlt: 'Woman practicing slow breathwork and recovery in low light',
    statement: 'Downshift the noise. Rebuild the nervous system.',
    detail: 'Guided breathwork, low-impact tissue work, and deliberate pacing between peak days.',
  },
  {
    id: 'performance',
    num: '04',
    label: 'PEAK PERFORMANCE',
    code: 'VELOCITY / EDGE',
    accent: '#aa061b',
    Icon: BoltIcon,
    image: peakPerformanceImage,
    imageAlt: 'Woman in an explosive athletic conditioning stance',
    statement: 'Sharp output when your foundation is locked in.',
    detail: 'Explosive conditioning, coordination, and stamina that hold form when fatigue hits.',
  },
]

export default function FreedomToMove({ onNextSection }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const sectionRef = useRef(null)
  const tensionFillRef = useRef(null)
  const driftWordRef = useRef(null)
  const chevronRef = useRef(null)

  const currentPillar = PILLARS[activeIndex]

  // Automatic pillar cycling (pauses on hover/focus)
  useEffect(() => {
    if (isPaused) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length)
    }, AUTO_CYCLE_MS)

    return () => window.clearInterval(timer)
  }, [isPaused])

  // GSAP scroll-driven choreography & AOS refresh
  useEffect(() => {
    AOS.refresh()

    const ctx = gsap.context(() => {
      if (tensionFillRef.current) {
        gsap.fromTo(
          tensionFillRef.current,
          { scaleY: 0.08 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 35%',
              scrub: 0.6,
            },
          }
        )
      }

      if (driftWordRef.current) {
        gsap.fromTo(
          driftWordRef.current,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        )
      }

      if (chevronRef.current) {
        gsap.to(chevronRef.current, {
          y: 6,
          duration: 1.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSelectPillar = (idx) => {
    setActiveIndex(idx)
  }

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative w-full min-h-screen bg-[#1c1c1c] text-[#b3b3b3] px-6 md:px-14 py-24 md:py-32 overflow-hidden flex flex-col justify-between"
    >
      {/* Oversized ghost editorial typography drifting in depth */}
      <div
        ref={driftWordRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 top-24 font-display uppercase text-[22vw] leading-none tracking-tight text-[#b3b3b3]/[0.03] whitespace-nowrap"
      >
        MOVEMENT
      </div>

      {/* Top editorial bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between border-b border-[#b3b3b3]/15 pb-4">
        <span className="font-body text-[11px] tracking-[0.3em] text-[#b3b3b3]/60 uppercase">
          03 — Philosophy
        </span>
        <span className="font-body text-[11px] tracking-[0.25em] text-[#b3b3b3]/40 uppercase">
          Women’s Training Architecture
        </span>
      </div>

      {/* Main asymmetrical stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-12 md:my-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left 7 cols: Headline + Auto-cycling Pillar Index */}
        <div
          className="lg:col-span-7"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="mb-8">
            <motion.h2
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="font-display uppercase tracking-tight leading-[0.9] text-[#f4f4f2] text-4xl sm:text-6xl xl:text-7xl"
            >
              Freedom to Move
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="font-display italic font-normal uppercase tracking-tight leading-[0.95] text-[#aa061b] text-4xl sm:text-6xl xl:text-7xl"
            >
              Potential to Perform
            </motion.h2>
          </div>

          <p
            data-aos="fade-up"
            data-aos-duration="700"
            className="font-body text-[13px] md:text-[14px] text-[#b3b3b3]/65 leading-relaxed max-w-xl mb-8"
          >
            Every program we build rests on the same four pillars. Watch the sequence
            cycle automatically or select a discipline to hold focus.
          </p>

          {/* Interactive editorial rows with live auto-advance timer bar */}
          <div className="border-t border-[#b3b3b3]/15">
            {PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex
              const RowIcon = pillar.Icon

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onMouseEnter={() => handleSelectPillar(idx)}
                  onFocus={() => {
                    setIsPaused(true)
                    handleSelectPillar(idx)
                  }}
                  onBlur={() => setIsPaused(false)}
                  onClick={() => handleSelectPillar(idx)}
                  className="group relative w-full text-left py-5 px-2 sm:px-3 border-b border-[#b3b3b3]/15 flex items-center justify-between gap-4 transition-colors duration-300 cursor-pointer focus:outline-none"
                >
                  {/* Base track when active */}
                  {isActive && (
                    <span className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-[#b3b3b3]/15 overflow-hidden">
                      <motion.span
                        key={`${pillar.id}-${isPaused ? 'paused' : 'running'}`}
                        initial={{ scaleX: isPaused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPaused ? 0.25 : AUTO_CYCLE_MS / 1000,
                          ease: 'linear',
                        }}
                        className="block w-full h-full origin-left"
                        style={{ backgroundColor: pillar.accent }}
                      />
                    </span>
                  )}

                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span
                      className="font-body text-xs tracking-[0.22em] transition-colors duration-300"
                      style={{
                        color: isActive ? pillar.accent : 'rgba(179,179,179,0.45)',
                      }}
                    >
                      {pillar.num}
                    </span>

                    <span
                      className={`font-display uppercase tracking-wide text-xl sm:text-2xl md:text-3xl transition-all duration-300 ${
                        isActive
                          ? 'text-[#f4f4f2] translate-x-1.5'
                          : 'text-[#b3b3b3]/70 group-hover:text-[#f4f4f2]'
                      }`}
                    >
                      {pillar.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline font-body text-[10px] tracking-[0.25em] text-[#b3b3b3]/40 uppercase">
                      {pillar.code}
                    </span>
                    <RowIcon
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isActive
                          ? 'text-[#f4f4f2] scale-110'
                          : 'text-[#b3b3b3]/45 group-hover:text-[#b3b3b3]'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right 5 cols: GSAP Tension Rail + Clean Editorial Photography Spotlight */}
        <div
          className="lg:col-span-5 flex items-stretch gap-5 sm:gap-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* GSAP ScrollTrigger vertical tension rail */}
          <div className="w-[2px] bg-[#b3b3b3]/15 relative shrink-0 self-stretch min-h-[360px]">
            <div
              ref={tensionFillRef}
              className="w-full h-full origin-top"
              style={{ backgroundColor: currentPillar.accent }}
            />
          </div>

          <div className="flex-1 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPillar.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex flex-col"
              >
                {/* Clean editorial photo container (no top overlay or icon) */}
                <div
                  className="relative w-full aspect-[4/5] max-h-[460px] bg-[#141414] border border-[#b3b3b3]/15 overflow-hidden"
                  
                >
                  <motion.img
                    src={currentPillar.image}
                    alt={currentPillar.imageAlt}
                    initial={{ scale: 1.06, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="w-full h-full object-cover object-center contrast-125"
                  />

                  {/* Moody editorial dark gradient scrim for lower caption legibility */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(28,28,28,0.92) 0%, rgba(28,28,28,0.22) 48%, rgba(28,28,28,0) 75%)',
                    }}
                  />

                  {/* Bottom editorial caption anchored inside lower frame */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-display uppercase text-lg sm:text-xl text-[#f4f4f2] tracking-wide leading-tight mb-1.5">
                      {currentPillar.statement}
                    </p>
                    <p className="font-body text-[12px] text-[#b3b3b3]/75 leading-relaxed">
                      {currentPillar.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Editorial scroll cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex justify-center">
        <button
          type="button"
          onClick={onNextSection}
          aria-label="Scroll to next section"
          className="group flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
        >
          <span className="font-body text-[10px] tracking-[0.28em] text-[#b3b3b3]/50 uppercase group-hover:text-[#f4f4f2] transition-colors">
            Scroll
          </span>
          <span
            ref={chevronRef}
            className="text-[#b3b3b3]/70 group-hover:text-[#aa061b] transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>
      </div>
    </section>
  )
}