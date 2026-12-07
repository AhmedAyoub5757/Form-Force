import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import athleteLeft from '../../assets/images/athlete-left.png'
import athleteRight from '../../assets/images/athlete-right.png'

const EASE = [0.16, 1, 0.3, 1]

export default function Recovery() {
  return (
    <section
      id="recovery"
      className="section-rhythm relative w-full min-h-[72svh] bg-ink overflow-hidden flex items-center justify-center md:min-h-screen"
      data-aos="fade-up"
    >
      <div className="absolute top-10 left-8 md:left-14 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase z-30">
        Recovery
      </div>

      {/* Central atmospheric glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 z-0"
        style={{ background: 'radial-gradient(circle, #aa061b, transparent 70%)' }}
      />

      {/* Left flanking subject */}
      <div
        className="pointer-events-none absolute left-0 bottom-0 z-10 hidden h-[78svh] max-h-[800px] w-[78vw] max-w-[880px] md:block md:h-[86svh] md:w-[64vw]"
      >
        <img
          src={athleteLeft}
          alt="Athlete training with battle ropes"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full select-none object-contain object-left-bottom"
          style={{
            maskImage: 'linear-gradient(to right, black 0%, black 70%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 0%, black 70%, transparent 100%)',
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      </div>

      {/* Right flanking subject */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 z-10 hidden h-[78svh] max-h-[800px] w-[82vw] max-w-[1100px] md:block md:h-[86svh]"
      >
        <img
          src={athleteRight}
          alt="Athlete training with a kettlebell"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full select-none object-contain object-right-bottom"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      </div>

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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          className="mt-8"
        >
          <Link
            to="/coming-soon"
            className="border-b border-ash/40 pb-2 font-body text-[12px] uppercase tracking-[0.15em] text-ash transition-colors duration-500 hover:border-signal hover:text-signal"
          >
            Meet Your Coaches
          </Link>
        </motion.div>
      </div>
    </section>
  )
}