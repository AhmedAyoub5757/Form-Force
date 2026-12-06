import { motion } from 'framer-motion'
import mobilityImage from '../../assets/images/deep-mobility1.jpg'

const EASE = [0.16, 1, 0.3, 1]

const revealWords = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.12 },
  },
}

const revealWord = {
  hidden: { opacity: 0, y: '0.65em', rotateX: -45 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: EASE },
  },
}

export default function MobilityJourney() {
  return (
    <section
      id="range-of-motion"
      className="section-rhythm relative isolate overflow-hidden bg-[#191919] px-6 text-ash md:px-14"
      data-aos="fade-up"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-[13%] -z-10 select-none font-display text-[27vw] leading-none text-ash/[0.025]"
      >
        RANGE
      </span>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-8 flex items-center gap-3 font-body text-[10px] uppercase tracking-[0.28em] text-ash/50"
          >
            <span className="h-px w-9 bg-signal" />
            Range of Motion
          </motion.p>

          <motion.h2
            variants={revealWords}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            aria-label="Own your full range"
            className="font-display uppercase leading-[0.84] tracking-tight text-5xl sm:text-7xl xl:text-[6.5rem]"
          >
            <span className="block overflow-hidden">
              <motion.span variants={revealWord} className="block origin-bottom">
                Own your
              </motion.span>
            </span>
            <span className="block overflow-hidden text-signal">
              <motion.span variants={revealWord} className="block origin-bottom">
                full range.
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
            className="mt-8 max-w-md font-body text-sm leading-relaxed text-ash/60"
          >
            Power is only useful where you can reach. We build control at the
            edges of your movement, then make that range yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.56, ease: EASE }}
            className="mt-10 flex items-center gap-4 border-t border-ash/15 pt-5"
          >
            <span aria-hidden="true" className="h-10 w-px bg-signal" />
            <span className="max-w-[13rem] font-body text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ash/45">
              Start with control. Expand with intention.
            </span>
          </motion.div>
        </div>

        <div className="relative">
          <div className="radius-editorial relative aspect-[5/4] max-h-[500px] overflow-hidden border border-ash/15 bg-[#111]">
            <img
              src={mobilityImage}
              alt="Athlete moving through a controlled mobility stretch"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/5 to-ink/20" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/20 to-transparent" />

            <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">
              <p className="mb-2 font-body text-[9px] uppercase tracking-[0.22em] text-ash/50">
                Mobility / Field note
              </p>
              <p className="max-w-md font-display text-2xl uppercase leading-[0.95] text-ash sm:text-4xl">
                Freedom, under control.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
