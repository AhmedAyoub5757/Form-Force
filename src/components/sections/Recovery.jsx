import { motion } from 'framer-motion'
import athleteLeft from '../../assets/images/athlete-left.png'
import athleteRight from '../../assets/images/athlete-right.png'

const EASE = [0.16, 1, 0.3, 1]

export default function Recovery() {
  return (
    <section className="relative w-full min-h-screen bg-ink overflow-hidden flex items-center justify-center">
      <div className="absolute top-10 left-8 md:left-14 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase z-30">
        06 — Recovery
      </div>

      {/* Central atmospheric glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 z-0"
        style={{ background: 'radial-gradient(circle, #aa061b, transparent 70%)' }}
      />

      {/* Left flanking subject */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
        className="pointer-events-none absolute left-0 bottom-0 z-10 h-[90%] w-[44%] md:w-[54%]"
      >
        <img
          src={athleteLeft}
          alt="Athlete training with battle ropes"
          className="w-full h-full object-contain object-left-bottom select-none"
          style={{
            transform: 'rotate(-3deg)',
            maskImage:
              'linear-gradient(to top, transparent 0%, black 25%, black 100%), linear-gradient(to right, black 70%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, black 25%, black 100%), linear-gradient(to right, black 70%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </motion.div>

      {/* Right flanking subject */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
        className="pointer-events-none absolute right-0 bottom-0 z-10 h-[90%] w-[44%] md:w-[78%]"
      >
        <img
          src={athleteRight}
          alt="Athlete training with a kettlebell"
          className="w-full h-full object-contain object-right-bottom select-none"
          style={{
            transform: 'rotate(3deg)',
            maskImage:
              'linear-gradient(to top, transparent 0%, black 25%, black 100%), linear-gradient(to left, black 70%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, black 25%, black 100%), linear-gradient(to left, black 70%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </motion.div>

      {/* Center overlay stack */}
      <div className="relative z-20 flex flex-col items-center text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display uppercase leading-[0.95] text-ash text-4xl md:text-6xl lg:text-7xl"
        >
          Your Next Best
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="font-display uppercase leading-[0.95] text-ash/60 text-4xl md:text-6xl lg:text-7xl"
        >
          Starts With
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="font-display uppercase leading-[0.95] text-signal text-4xl md:text-6xl lg:text-7xl"
        >
          Recovery
        </motion.h2>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          className="mt-8 font-body text-[12px] tracking-[0.15em] uppercase text-ink bg-ash rounded-full px-8 py-3.5 hover:bg-signal hover:text-ash transition-colors duration-500 cursor-pointer"
        >
          Meet Your Coaches
        </motion.button>
      </div>
    </section>
  )
}