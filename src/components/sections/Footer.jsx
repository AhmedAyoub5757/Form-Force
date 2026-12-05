import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { HourglassIcon, CameraIcon, PlayIcon, MailIcon } from '../ui/Icons'

const EASE = [0.16, 1, 0.3, 1]

const NAV_COLUMNS = [
  { heading: 'Explore', links: ['Programs', 'Coaches', 'Studio', 'Pricing'] },
  { heading: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  { heading: 'Support', links: ['FAQ', 'Membership', 'Returns', 'Help Center'] },
]

const SOCIALS = [
  { Icon: CameraIcon, label: 'Instagram' },
  { Icon: PlayIcon, label: 'TikTok' },
  { Icon: MailIcon, label: 'Email' },
]

export default function Footer() {
  const wordmarkRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(wordmarkRef.current, { clipPath: 'inset(0 100% 0 0)' })
      gsap.to(wordmarkRef.current, {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.4,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: wordmarkRef.current,
          start: 'top 85%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={sectionRef} className="relative w-full bg-ink border-t border-ash/10 pt-16 md:pt-20 pb-8 px-6 md:px-14 overflow-hidden">
      {/* Top split header row */}
      <div className="flex items-start justify-between mb-20 md:mb-28">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display uppercase text-ash text-2xl md:text-4xl leading-none max-w-[40%]"
        >
          Train Different.
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-ash/20 flex items-center justify-center shrink-0"
        >
          <HourglassIcon className="w-5 h-5 md:w-6 md:h-6 text-ash" />
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="font-display uppercase text-signal text-2xl md:text-4xl leading-none max-w-[40%] text-right"
        >
          Belong Here.
        </motion.h3>
      </div>

      {/* Middle: copy/CTA + nav directory */}
      <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16 mb-24 md:mb-32">
        {/* Left: copy + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-body text-[14px] text-ash/60 leading-relaxed max-w-xs mb-6">
            A members-only floor for women who train with intent. Limited cohorts, no crowds, no compromise.
          </p>
          <button className="font-body text-[12px] tracking-[0.15em] uppercase text-ink bg-ash rounded-full px-7 py-3 hover:bg-signal hover:text-ash transition-colors duration-500">
            Join The Floor
          </button>
        </motion.div>

        {/* Right: four-column nav */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {NAV_COLUMNS.map((col, i) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            >
              <p className="font-body text-[11px] tracking-[0.2em] text-ash/40 uppercase mb-4">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-[13px] text-ash/70 hover:text-signal transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Fourth column: connect icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.24 }}
          >
            <p className="font-body text-[11px] tracking-[0.2em] text-ash/40 uppercase mb-4">
              Connect
            </p>
            <div className="flex gap-2.5">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-ash/20 flex items-center justify-center text-ash/60 hover:border-signal hover:text-signal hover:scale-110 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="w-full overflow-hidden mb-6 md:mb-8">
        <h2
          ref={wordmarkRef}
          className="font-display text-ash uppercase leading-none text-center whitespace-nowrap"
          style={{ fontSize: 'clamp(3.5rem, 14vw, 11rem)' }}
        >
          FORMA ATELIER
        </h2>
      </div>

      {/* Bottom legal bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-ash/10">
        <p className="font-body text-[11px] text-ash/40">
          © 2026 Forma Atelier. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="font-body text-[11px] text-ash/40 hover:text-ash/70 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="font-body text-[11px] text-ash/40 hover:text-ash/70 transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  )
}