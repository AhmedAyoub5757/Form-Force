import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'

const STATEMENT =
  "Every joint has a story. We train the full arc of it — not just the muscle, but the range behind it."

export default function MobilityJourney() {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])
  const arcRef = useRef(null)
  const counterRef = useRef(null)

  useEffect(() => {
    const circumference = 2 * Math.PI * 85

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
        },
      })

      tl.to(
        wordsRef.current,
        {
          opacity: 1,
          color: '#b3b3b3',
          stagger: 0.08,
          ease: 'none',
        },
        0
      )

      tl.to(
        arcRef.current,
        {
          strokeDashoffset: 0,
          ease: 'none',
        },
        0
      )

      tl.to(
        counterRef.current,
        {
          textContent: 162,
          duration: 1,
          snap: { textContent: 1 },
          ease: 'none',
        },
        0
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const words = STATEMENT.split(' ')

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-ink flex items-center overflow-hidden"
    >
      <div className="absolute top-10 left-8 md:left-14 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase">
        02 — Range of Motion
      </div>

      <div className="relative z-10 w-full px-8 md:px-14 grid md:grid-cols-[1.3fr_0.9fr] gap-16 items-center">
        {/* Left: scrubbed manifesto statement */}
        <h2 className="font-display uppercase leading-[0.98] text-4xl md:text-6xl lg:text-7xl">
          {words.map((word, i) => (
            <span
              key={i}
              ref={(el) => (wordsRef.current[i] = el)}
              className="inline-block mr-4 opacity-15 text-ash/20 transition-colors"
            >
              {word}
            </span>
          ))}
        </h2>

        {/* Right: animated ROM arc + counter */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <svg viewBox="0 0 200 200" className="w-48 h-48 md:w-64 md:h-64 -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#b3b3b3"
              strokeOpacity="0.1"
              strokeWidth="2"
            />
            <circle
              ref={arcRef}
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#aa061b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 85}
              strokeDashoffset={2 * Math.PI * 85}
            />
          </svg>
          <div className="text-right">
            <p className="font-display text-ash text-6xl md:text-7xl leading-none">
              <span ref={counterRef}>0</span>°
            </p>
            <p className="font-body text-[11px] tracking-[0.2em] text-ash/50 uppercase mt-2">
              Average Shoulder ROM Gain
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}