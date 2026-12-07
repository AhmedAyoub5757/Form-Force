import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import WipeImage from '../ui/WipeImage'
import avatar1 from '../../assets/images/member-headshot-1.png'
import avatar2 from '../../assets/images/member-headshot-2.png'
import avatar3 from '../../assets/images/member-headshot-3.png'
import awardImage1 from '../../assets/images/sport-feature-warm.jpg'
import awardImage2 from '../../assets/images/full-strength.jpg'
import awardImage3 from '../../assets/images/active-recovery.jpg'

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
    image: awardImage1,
  },
  {
    title: 'Outstanding Member Experience',
    summary: 'Awarded for consistency, coaching quality, and measurable member outcomes.',
    year: '2025',
    category: 'Wellbeing Excellence Awards',
    image: awardImage2,
  },
  {
    title: 'Studio Design of the Year',
    summary: 'Honored for an atmosphere built around focus, not spectacle.',
    year: '2025',
    category: 'Interior & Experience Design',
    image: awardImage3,
  },
]

export default function Awards() {
  return (
    <section id="recognition" className="section-rhythm relative w-full bg-ink overflow-hidden" data-aos="fade-up">
      <div className="mb-8 px-6 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase md:mb-12 md:px-14">
        Recognition
      </div>

      {/* Centered dual-tone headline */}
      <div className="text-center mb-10 md:mb-20 px-6">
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
      <div className="grid md:grid-cols-[0.75fr_1.25fr] gap-10 md:gap-16 px-6 md:px-14">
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

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            className="mt-10 self-start"
          >
            <a href="#philosophy" className="border-b border-ash/30 pb-2 font-body text-[12px] uppercase tracking-[0.15em] text-ash transition-colors hover:border-signal hover:text-signal">
              Explore Our Approach
            </a>
          </motion.div>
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
              className={`flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center sm:gap-6 sm:py-7 ${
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

              <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-4">
                <WipeImage
                  src={award.image}
                  alt=""
                  loading="lazy"
                  className="radius-editorial-tight h-14 w-20 object-cover sm:h-20 sm:w-28 md:h-24 md:w-36"
                />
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

      {/* Member detail strip */}
      <div className="relative z-20 mt-10 flex w-full flex-col gap-3 px-6 sm:mt-16 sm:flex-row sm:gap-5 md:px-14">
        {/* Left container: avatars + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex w-full flex-1 items-center justify-between gap-4 border-y border-ash/15 px-4 py-5 sm:px-6 sm:py-6"
        >
          <div>
            <div className="mb-3 flex -space-x-3">
              {[avatar1, avatar2, avatar3].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-ink object-cover sm:h-10 sm:w-10"
                />
              ))}
            </div>
            <p className="font-body text-[11px] tracking-[0.15em] text-ash/50 uppercase">
              2,400+ Members Strong
            </p>
          </div>
          <Link to="/coming-soon" className="shrink-0 border-b border-ash/40 pb-2 font-body text-[12px] uppercase tracking-[0.15em] text-ash transition-colors hover:border-signal hover:text-signal">
            Join Us
          </Link>
        </motion.div>

        {/* Right container: rating over dot-matrix */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="relative flex min-h-20 w-full items-center justify-center overflow-hidden border-y border-ash/15 px-4 py-4 sm:min-h-0 sm:w-[36%] sm:px-6 sm:py-6 md:w-[28%]"
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(179,179,179,0.25) 1px, transparent 1px)',
              backgroundSize: '10px 10px',
            }}
          />
          <p className="relative font-display text-ash text-4xl md:text-5xl leading-none">
            4.7<span className="text-ash/40 text-xl md:text-2xl"> /5</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}