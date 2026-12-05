import { motion } from 'framer-motion'
import { ChevronDown, TrophyIcon } from '../ui/Icons'
import avatar1 from '../../assets/images/member-headshot-1.png'
import avatar2 from '../../assets/images/member-headshot-2.png'
import avatar3 from '../../assets/images/member-headshot-3.png'

const EASE = [0.16, 1, 0.3, 1]

const CATEGORIES = [
  { num: '01', label: 'Innovation & Technology' },
  { num: '02', label: 'Health & Wellbeing' },
  { num: '03', label: 'Design & Experience' },
]

const AWARDS = [
  {
    title: 'Best Women-Only Training Concept',
    summary: 'Recognized for redefining what a members-only training floor can feel like.',
    year: '2026',
    category: 'Fitness Innovation Awards',
  },
  {
    title: 'Outstanding Member Experience',
    summary: 'Awarded for consistency, coaching quality, and measurable member outcomes.',
    year: '2025',
    category: 'Wellbeing Excellence Awards',
  },
  {
    title: 'Studio Design of the Year',
    summary: 'Honored for an atmosphere built around focus, not spectacle.',
    year: '2025',
    category: 'Interior & Experience Design',
  },
]

export default function Awards() {
  return (
    <section className="relative w-full bg-ink pt-0 pb-40 md:pb-48 overflow-hidden">
      {/* Top boundary — overlapping up-chevron */}
      <div className="relative flex justify-center -mt-7 mb-16 md:mb-20 z-30">
        <div className="w-14 h-14 rounded-full bg-ink border border-ash/20 flex items-center justify-center text-ash/70 hover:border-signal hover:text-signal transition-colors duration-300 cursor-pointer shadow-xl shadow-black/40">
          <ChevronDown className="w-5 h-5 rotate-180" />
        </div>
      </div>

      <div className="absolute top-20 left-8 md:left-14 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase z-10">
        07 — Recognition
      </div>

      {/* Centered dual-tone headline */}
      <div className="text-center mb-16 md:mb-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display uppercase leading-[0.95] text-ash text-3xl md:text-5xl lg:text-6xl"
        >
          Recognized For Helping
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="font-display uppercase leading-[0.95] text-ash/40 text-3xl md:text-5xl lg:text-6xl"
        >
          People Move Better
        </motion.h2>
      </div>

      {/* Two-column main grid */}
      <div className="grid md:grid-cols-[0.75fr_1.25fr] gap-12 md:gap-16 px-6 md:px-14">
        {/* Left: index stack + CTA */}
        <div className="flex flex-col justify-between">
          <div>
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.1 }}
                className="pb-4 mb-4 border-b border-ash/10"
              >
                <p className="font-body text-[13px] tracking-[0.1em] uppercase">
                  <span className="text-signal mr-2">{cat.num}</span>
                  <span className="text-ash/60">{cat.label}</span>
                </p>
              </motion.div>
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            className="mt-10 self-start font-body text-[12px] tracking-[0.15em] uppercase text-ash border border-ash/25 rounded-full px-7 py-3 hover:border-signal hover:text-signal transition-colors duration-500"
          >
            Explore Our Approach
          </motion.button>
        </div>

        {/* Right: three-row recognition list */}
        <div>
          {AWARDS.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.12 }}
              className={`flex items-center justify-between gap-6 py-7 ${
                i !== AWARDS.length - 1 ? 'border-b border-ash/10' : ''
              }`}
            >
              <div className="max-w-sm">
                <h4 className="font-display text-ash uppercase text-lg md:text-2xl leading-tight mb-2">
                  {award.title}
                </h4>
                <p className="font-body text-[13px] text-ash/50 leading-relaxed">
                  {award.summary}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <TrophyIcon className="w-9 h-9 md:w-11 md:h-11 text-ash/70" />
                <div className="text-right">
                  <p className="font-display text-ash text-sm md:text-base leading-none">{award.year}</p>
                  <p className="font-body text-[10px] text-ash/40 uppercase tracking-[0.1em] mt-1 max-w-[90px]">
                    {award.category}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom strip — partial peek */}
      <div className="absolute -bottom-20 md:-bottom-24 left-0 w-full px-6 md:px-14 flex gap-5 z-20">
        {/* Left container: avatars + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex-1 bg-ash/[0.04] border border-ash/15 rounded-t-3xl px-6 pt-6 pb-16 flex items-center justify-between"
        >
          <div>
            <div className="flex -space-x-3 mb-3">
              {[avatar1, avatar2, avatar3].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover border-2 border-ink"
                />
              ))}
            </div>
            <p className="font-body text-[11px] tracking-[0.15em] text-ash/50 uppercase">
              2,400+ Members Strong
            </p>
          </div>
          <button className="font-body text-[12px] tracking-[0.15em] uppercase text-ink bg-ash rounded-full px-6 py-3 hover:bg-signal hover:text-ash transition-colors duration-500 shrink-0">
            Join Us
          </button>
        </motion.div>

        {/* Right container: rating over dot-matrix */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="relative w-[36%] md:w-[28%] bg-ash/[0.04] border border-ash/15 rounded-t-3xl px-6 pt-6 pb-16 overflow-hidden flex items-center justify-center"
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(179,179,179,0.25) 1px, transparent 1px)',
              backgroundSize: '10px 10px',
            }}
          />
          <p className="relative font-display text-ash text-4xl md:text-5xl leading-none">
            4,7<span className="text-ash/40 text-xl md:text-2xl"> /5</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}