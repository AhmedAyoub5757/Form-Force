import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { ChevronDown } from '../ui/Icons'

const EASE = [0.16, 1, 0.3, 1]
const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const ACTIVE_DAY = 3

const CHIPS = [
  { label: 'Mobility', offset: 0 },
  { label: 'Strength', offset: 28 },
  { label: 'Recovery', offset: 8 },
  { label: 'Balance', offset: 36 },
  { label: 'Endurance', offset: 14 },
]

export default function DailyFocus() {
  const marqueeRef = useRef(null)
  const chartLineRef = useRef(null)
  const chartAreaRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kinetic background marquee — continuous drift
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 22,
        repeat: -1,
        ease: 'none',
      })

      // Chart draw-in on scroll
      const lineLength = chartLineRef.current.getTotalLength()
      gsap.set(chartLineRef.current, {
        strokeDasharray: lineLength,
        strokeDashoffset: lineLength,
      })
      gsap.set(chartAreaRef.current, { opacity: 0 })

      gsap.to(chartLineRef.current, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      })
      gsap.to(chartAreaRef.current, {
        opacity: 1,
        duration: 1.2,
        delay: 0.6,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-ink overflow-hidden flex flex-col"
      style={{ perspective: '900px' }}
    >
      {/* LAYER 1 — perspective grid */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: 'rotateX(62deg)',
          transformOrigin: 'center top',
          backgroundImage:
            'linear-gradient(to right, rgba(179,179,179,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(179,179,179,0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to top, black 10%, transparent 75%)',
          WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent 75%)',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      {/* LAYER 2 — kinetic marquee keywords */}
      <div className="absolute top-[14%] left-0 z-10 w-full overflow-hidden pointer-events-none">
        <div ref={marqueeRef} className="flex whitespace-nowrap w-[200%]">
          {[0, 1].map((rep) => (
            <span
              key={rep}
              className="font-display text-ash/10 uppercase text-[8vw] leading-none tracking-tight px-6"
            >
              MOVEMENT&nbsp;&#10022;&nbsp;RECOVERY&nbsp;&#10022;&nbsp;CONSISTENCY&nbsp;&#10022;&nbsp;PROGRESS&nbsp;&#10022;
            </span>
          ))}
        </div>
      </div>

      {/* LAYER 3 — centered dashboard card */}
      <div className="relative z-20 flex justify-center pt-20 md:pt-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative w-full max-w-md bg-gradient-to-b from-ash/10 to-ash/[0.03] backdrop-blur-xl border border-ash/15 rounded-[2.5rem] px-7 pt-10 pb-6 shadow-2xl shadow-black/50"
        >
          {/* Circular indicator overlapping top edge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-ink border border-ash/20 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
          </div>

          {/* Card header */}
          <div className="mb-6">
            <p className="font-body text-[11px] tracking-[0.2em] text-ash/50 uppercase">This Week</p>
            <h3 className="font-display text-2xl md:text-3xl text-ash uppercase leading-tight mt-1">
              Session Intensity
            </h3>
          </div>

          {/* Line / area chart */}
          <div className="relative mb-6">
            <svg viewBox="0 0 360 160" className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#aa061b" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#aa061b" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Area fill */}
              <path
                ref={chartAreaRef}
                d="M0,110 C40,70 80,130 120,95 C160,55 200,100 240,45 C270,10 300,60 330,40 L360,40 L360,150 L0,150 Z"
                fill="url(#areaFill)"
              />

              {/* Glowing line */}
              <path
                ref={chartLineRef}
                d="M0,110 C40,70 80,130 120,95 C160,55 200,100 240,45 C270,10 300,60 330,40"
                fill="none"
                stroke="#aa061b"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#glow)"
              />

              {/* Dotted reference line + peak marker */}
              <line x1="270" y1="10" x2="270" y2="150" stroke="#b3b3b3" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
              <circle cx="270" cy="10" r="4.5" fill="#1c1c1c" stroke="#aa061b" strokeWidth="2" />

              {/* Y-axis labels */}
              <text x="352" y="20" textAnchor="end" className="fill-ash/40" style={{ font: '9px Inter' }}>100</text>
              <text x="352" y="60" textAnchor="end" className="fill-ash/40" style={{ font: '9px Inter' }}>75</text>
              <text x="352" y="100" textAnchor="end" className="fill-ash/40" style={{ font: '9px Inter' }}>50</text>
              <text x="352" y="140" textAnchor="end" className="fill-ash/40" style={{ font: '9px Inter' }}>25</text>
            </svg>
          </div>

          {/* Day selector row */}
          <div className="flex justify-between mb-5">
            {DAYS.map((day, i) => (
              <button
                key={i}
                className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center font-body text-[12px] transition-all duration-300 ${
                  i === ACTIVE_DAY
                    ? 'bg-signal text-ash'
                    : 'border border-ash/20 text-ash/50 hover:border-ash/40'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Date range switcher */}
          <div className="flex items-center justify-center gap-4 border border-ash/15 rounded-full py-2.5 px-5 mx-auto w-fit">
            <ChevronDown className="w-3.5 h-3.5 rotate-90 text-ash/50" />
            <span className="font-body text-[12px] tracking-wide text-ash/70">15 Nov — 21 Nov</span>
            <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-ash/50" />
          </div>
        </motion.div>
      </div>

      {/* LAYER 4 — left copy + CTA / right chip cluster */}
      <div className="relative z-20 flex-1 w-full grid md:grid-cols-2 gap-10 px-8 md:px-16 pb-16 pt-12 items-end">
        {/* Left: copy + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-body text-[14px] leading-relaxed text-ash/70 max-w-xs mb-6">
            Small, consistent sessions compound faster than occasional heroics. We track every rep so you don't have to guess whether it's working.
          </p>
          <button className="font-body text-[12px] tracking-[0.15em] uppercase text-ash border border-ash/30 bg-ink/40 rounded-full px-7 py-3 hover:border-signal hover:text-signal transition-colors duration-500">
            Track My Progress
          </button>
        </motion.div>

        {/* Right: staggered chip cluster */}
        <div className="flex flex-col items-end gap-3">
          {CHIPS.map((chip, i) => (
            <motion.span
              key={chip.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
              style={{ marginRight: `${chip.offset}px` }}
              className="font-body text-[12px] tracking-[0.1em] uppercase text-ash/70 border border-ash/20 rounded-full px-5 py-2 hover:border-signal hover:text-signal transition-colors duration-300 cursor-pointer"
            >
              {chip.label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}