import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../../lib/gsap'
import { HourglassIcon, DoubleArrowUp, ChevronDown, ArrowRightCircle } from '../ui/Icons'
import bgBokeh from '../../assets/images/hero-bg-bokeh.jpg'
import subject from '../../assets/images/hero-subject.png'

const EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const scrollIconRef = useRef(null)
  const statRef = useRef(null)
  const blobRef = useRef(null)

  useEffect(() => {
    // Ambient background blobs drifting
    gsap.to(blobRef.current, {
      x: 40,
      y: -30,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    // Scroll indicator pulse
    gsap.to(scrollIconRef.current, {
      y: 8,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    })
  }, [])

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-ink">
      {/* BACK LAYER — blurred bokeh environment */}
      <div className="absolute inset-0 z-0">
        <img src={bgBokeh} alt="" className="w-full h-full object-cover opacity-40" />
        <div
          ref={blobRef}
          className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, #aa061b, transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-ink/70" />
      </div>

      {/* TOP BAR — brand mark + CTA */}
      <div className="relative z-30 flex items-start justify-between px-8 pt-8 md:px-14 md:pt-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-3"
        >
          <HourglassIcon className="w-5 h-5 text-ash" />
          <div className="font-body leading-none">
            <p className="text-[11px] tracking-[0.25em] text-ash uppercase">Forma</p>
            <p className="text-[11px] tracking-[0.25em] text-signal uppercase">Atelier</p>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="font-body text-[12px] tracking-[0.15em] uppercase text-ink bg-ash rounded-full px-6 py-3 hover:bg-signal hover:text-ash transition-colors duration-500"
        >
          Request Access
        </motion.button>
      </div>

      {/* FLOATING STAT CALLOUT — upper-left of subject */}
      <motion.div
        ref={statRef}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.4 }}
        className="absolute z-30 top-[26%] left-[6%] md:left-[10%] flex items-center gap-3 bg-ash/10 backdrop-blur-md border border-ash/20 rounded-2xl px-4 py-3"
      >
        <div className="font-body leading-tight">
          <p className="text-[10px] tracking-[0.2em] text-ash/70 uppercase">Members Transformed</p>
          <p className="font-display text-3xl text-ash">2,400<span className="text-sm align-top ml-1">+</span></p>
        </div>
        <div className="flex items-center gap-1 text-signal">
          <DoubleArrowUp className="w-4 h-4" />
          <span className="font-body text-xs">18%</span>
        </div>
      </motion.div>

      {/* SECONDARY HEADLINE STACK — upper-right quadrant */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
        className="absolute z-30 top-[22%] right-[6%] md:right-[12%] max-w-[280px] text-right"
      >
        <h2 className="font-display text-ash text-3xl md:text-4xl leading-[0.95] uppercase">
          Built for <span className="text-signal">Her</span> Strength
        </h2>
      </motion.div>

      {/* SUPPORTING COPY BLOCK — mid-right, above oversized text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.6 }}
        className="absolute z-30 bottom-[30%] right-[6%] md:right-[12%] max-w-[260px] text-right font-body text-[13px] leading-relaxed text-ash/70"
      >
        A private training floor designed around how women actually train — precision programming, zero intimidation, results you can measure.
      </motion.p>

      {/* HERO SUBJECT — cutout, centered, bottom fades into dark transition */}
      <div className="absolute z-20 bottom-0 left-1/2 -translate-x-1/2 w-[70%] md:w-[42%] max-w-[560px] pointer-events-none">
        <img
          src={subject}
          alt="Athlete lifting barbell"
          className="w-full h-auto object-contain"
          style={{
            maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          }}
        />
      </div>

      {/* PILLARS MICRO-LABEL — lower-left, above oversized text */}
      <div className="absolute z-30 bottom-[27%] left-[6%] md:left-[8%] flex items-center gap-2 font-body text-[11px] tracking-[0.2em] text-ash/60 uppercase">
        <span>Strength</span>
        <span className="text-signal">◆</span>
        <span>Form</span>
        <span className="text-signal">◆</span>
        <span>Community</span>
      </div>

      {/* OVERSIZED TYPE — solid layer behind subject */}
      <div className="absolute z-10 bottom-[4%] left-0 w-full pointer-events-none select-none">
        <h1 className="font-display text-ash uppercase leading-none text-center whitespace-nowrap"
          style={{ fontSize: 'clamp(4rem, 16vw, 13rem)' }}>
          RAW POWER
        </h1>
      </div>

      {/* OVERSIZED TYPE — hollow layer, masked to subject silhouette, sits above subject */}
      <div className="absolute z-25 bottom-[4%] left-0 w-full pointer-events-none select-none">
        <h1
          className="uppercase leading-none text-center whitespace-nowrap font-display"
          style={{
            fontSize: 'clamp(4rem, 16vw, 13rem)',
            color: 'transparent',
            WebkitTextStroke: '1.5px #b3b3b3',
            maskImage: `url(${subject})`,
            WebkitMaskImage: `url(${subject})`,
            maskSize: '42% auto',
            WebkitMaskSize: '42% auto',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center bottom',
            WebkitMaskPosition: 'center bottom',
          }}
        >
          RAW POWER
        </h1>
      </div>

      {/* FOREGROUND — capsule nav bar, overlapping giant text */}
      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        className="absolute z-40 bottom-[14%] left-1/2 -translate-x-1/2 flex items-center gap-6 md:gap-10 bg-ink/90 backdrop-blur-xl border border-ash/15 rounded-full px-5 py-3 md:px-8 md:py-4"
      >
        <div className="w-8 h-8 rounded-full border border-ash/30 flex items-center justify-center text-ash">
          <HourglassIcon className="w-4 h-4" />
        </div>

        {['Programs', 'Coaches', 'Studio', 'Pricing'].map((link) => (
          <a
            key={link}
            href="#"
            className="hidden md:inline font-body text-[12px] tracking-[0.1em] uppercase text-ash/80 hover:text-signal transition-colors duration-300"
          >
            {link}
          </a>
        ))}

        <button className="w-8 h-8 rounded-full bg-signal flex items-center justify-center text-ash hover:scale-110 transition-transform duration-300">
          <ArrowRightCircle className="w-4 h-4" />
        </button>
      </motion.nav>

      {/* SCROLL INDICATOR */}
      <div className="absolute z-30 bottom-[4%] right-[6%] md:right-[10%] flex flex-col items-center gap-2">
        <span className="font-body text-[10px] tracking-[0.2em] text-ash/50 uppercase [writing-mode:vertical-rl]">Scroll</span>
        <div ref={scrollIconRef} className="w-9 h-9 rounded-full border border-ash/30 flex items-center justify-center text-ash">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  )
}