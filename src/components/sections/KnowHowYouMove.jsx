import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from '../../lib/gsap'
import { PulseIcon, BoltIcon } from '../ui/Icons'
import session1 from '../../assets/images/session-1.jpg'
import session2 from '../../assets/images/session-2.jpg'
import session3 from '../../assets/images/session-3.jpg'
import session4 from '../../assets/images/session-4.jpg'
import session5 from '../../assets/images/session-5.jpg'

const EASE = [0.16, 1, 0.3, 1]

const SESSIONS = [
  {
    image: session1,
    title: 'Hip Mobility Flow',
    copy: "Twelve minutes, no equipment — built to unlock what yesterday's session left tight.",
  },
  {
    image: session2,
    title: 'Upper Body Activation',
    copy: 'A short wake-up for shoulders and lats before heavier pressing work.',
  },
  {
    image: session3,
    title: 'Core Control Circuit',
    copy: 'Slow, controlled bracing work — strength that shows up everywhere else.',
  },
  {
    image: session4,
    title: 'Posterior Chain Reset',
    copy: 'Hamstrings and glutes, isolated and re-taught to fire on command.',
  },
  {
    image: session5,
    title: 'Full Body Flow',
    copy: 'Everything you practiced this week, strung into one closing sequence.',
  },
]

export default function KnowHowYouMove() {
  const scoreRef = useRef(null)
  const ringRef = useRef(null)
  const sectionRef = useRef(null)
  const [activeSession, setActiveSession] = useState(0)

  useEffect(() => {
    const circumference = 2 * Math.PI * 34

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(scoreRef.current, {
            textContent: 87,
            duration: 1.4,
            snap: { textContent: 1 },
            ease: 'power2.out',
          })
          gsap.to(ringRef.current, {
            strokeDashoffset: circumference * (1 - 0.87),
            duration: 1.4,
            ease: 'power2.out',
          })
          obs.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  // Auto-cycle through sessions
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSession((prev) => (prev + 1) % SESSIONS.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  const session = SESSIONS[activeSession]

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen bg-ink px-6 md:px-14 py-24 md:py-28">
      <div className="absolute top-10 left-8 md:left-14 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase">
        05 — Know How You Move
      </div>

      <div className="grid md:grid-cols-2 gap-14 md:gap-16 mt-16 md:mt-20">
        {/* LEFT COLUMN — Assessment & Metrics (unchanged) */}
        <div className="flex flex-col sm:flex-row gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex-1 bg-ash/[0.03] border border-ash/15 rounded-3xl p-6 flex flex-col justify-between min-w-0 sm:max-w-[280px]"
          >
            <div className="flex items-start justify-between mb-8">
              <div>
                <p className="font-body text-[10px] tracking-[0.2em] text-ash/50 uppercase mb-1">
                  Movement Score
                </p>
                <p className="font-display text-ash text-6xl leading-none">
                  <span ref={scoreRef}>0</span>
                </p>
              </div>

              <div className="relative w-16 h-16 shrink-0">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="#b3b3b3" strokeOpacity="0.1" strokeWidth="4" />
                  <circle
                    ref={ringRef}
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke="#aa061b"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34}
                  />
                </svg>
                <PulseIcon className="absolute inset-0 m-auto w-5 h-5 text-ash/70" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="border border-ash/15 rounded-xl px-3 py-3">
                <BoltIcon className="w-4 h-4 text-signal mb-2" />
                <p className="font-display text-ash text-xl leading-none">72%</p>
                <p className="font-body text-[9px] tracking-[0.1em] text-ash/40 uppercase mt-1">Flexibility</p>
              </div>
              <div className="border border-ash/15 rounded-xl px-3 py-3">
                <PulseIcon className="w-4 h-4 text-signal mb-2" />
                <p className="font-display text-ash text-xl leading-none">65%</p>
                <p className="font-body text-[9px] tracking-[0.1em] text-ash/40 uppercase mt-1">Balance</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h3 className="font-display text-ash uppercase text-2xl md:text-3xl leading-tight mb-4">
              Your Body, Measured Honestly
            </h3>
            <p className="font-body text-[13px] text-ash/60 leading-relaxed mb-6 max-w-xs">
              No guesswork. Every assessment maps where you're strong, where you're guarded, and exactly what to train next.
            </p>
            <button className="self-start font-body text-[12px] tracking-[0.15em] uppercase text-ash border border-ash/30 bg-ink/40 rounded-full px-7 py-3 hover:border-signal hover:text-signal transition-colors duration-500 w-fit">
              Get Assessed
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Session Preview Module (auto-cycling) */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-display uppercase leading-[0.95] text-ash text-3xl md:text-5xl mb-2"
          >
            Small Sessions
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="font-display uppercase leading-[0.95] text-ash/40 text-3xl md:text-5xl mb-8"
          >
            Daily Consistency
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="relative bg-ash/[0.03] border border-ash/15 rounded-3xl p-4 md:p-5 flex gap-5 items-stretch overflow-hidden"
          >
            <div className="w-28 md:w-36 shrink-0 rounded-2xl overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={session.image}
                  src={session.image}
                  alt={session.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col justify-center py-2 min-w-0">
              <p className="font-body text-[10px] tracking-[0.2em] text-ash/40 uppercase mb-2">
                Today's Session
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={session.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <h4 className="font-display text-ash text-xl md:text-2xl uppercase leading-tight mb-2">
                    {session.title}
                  </h4>
                  <p className="font-body text-[12px] text-ash/50 leading-relaxed max-w-[220px]">
                    {session.copy}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-4 right-4 md:bottom-5 md:right-5 bg-ink/90 border border-ash/15 rounded-full px-3 py-1.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSession}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-body text-[11px] text-ash/70"
                >
                  {activeSession + 1}/{SESSIONS.length}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Progress dots */}
            <div className="absolute top-4 right-4 md:top-5 md:right-5 flex gap-1.5">
              {SESSIONS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === activeSession ? 'w-4 bg-signal' : 'w-1 bg-ash/20'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}