import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CameraIcon, PlayIcon, MailIcon } from '../ui/Icons'
import brandLogo from '../../assets/images/form-and-force-logo.svg'

const EASE = [0.16, 1, 0.3, 1]
const WORDMARK = Array.from('FORM & FORCE')

const wordmarkVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.08 },
  },
}

const letterVariants = {
  hidden: { opacity: 0, y: '110%', rotateX: -45 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.65, ease: EASE },
  },
}

const NAV_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Programs', href: '#explore' },
      { label: 'Coaches', href: '/coming-soon' },
      { label: 'Studio', href: '#philosophy' },
      { label: 'Pricing', href: '#membership' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#philosophy' },
      { label: 'Careers', href: '/coming-soon' },
      { label: 'Press', href: '/coming-soon' },
      { label: 'Contact', href: '/coming-soon' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'FAQ', href: '/coming-soon' },
      { label: 'Membership', href: '#membership' },
      { label: 'Returns', href: '/coming-soon' },
      { label: 'Help Center', href: '/coming-soon' },
    ],
  },
]

const SOCIALS = [
  { Icon: CameraIcon, label: 'Instagram' },
  { Icon: PlayIcon, label: 'TikTok' },
  { Icon: MailIcon, label: 'Email' },
]

export default function Footer() {
  return (
    <footer id="footer" data-aos="fade-up" className="section-rhythm relative w-full bg-ink border-t border-ash/10 px-6 md:px-14 overflow-hidden">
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
          initial={{ opacity: 1, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          className="flex h-14 w-14 shrink-0 items-center justify-center md:h-20 md:w-20"
        >
          <img src={brandLogo} alt="Form & Force logo" className="h-full w-full object-contain" />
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
          <Link to="/coming-soon" className="inline-block border-b border-ash/40 pb-2 font-body text-[12px] uppercase tracking-[0.15em] text-ash transition-colors hover:border-signal hover:text-signal">
            Join The Floor
          </Link>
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
                  <li key={link.label}>
                    {link.href.startsWith('#') ? (
                      <a href={link.href} className="font-body text-[13px] text-ash/70 hover:text-signal transition-colors duration-300">
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.href} className="font-body text-[13px] text-ash/70 hover:text-signal transition-colors duration-300">
                        {link.label}
                      </Link>
                    )}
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
                <Link
                  key={label}
                  to="/coming-soon"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-ash/20 flex items-center justify-center text-ash/60 hover:border-signal hover:text-signal hover:scale-110 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="w-full overflow-hidden mb-6 md:mb-8">
        <motion.h2
          aria-label="Form & Force"
          variants={wordmarkVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="flex justify-center font-display text-ash uppercase leading-none whitespace-nowrap"
          style={{ fontSize: 'clamp(3.5rem, 14vw, 11rem)' }}
        >
          {WORDMARK.map((character, index) => (
            <span key={`${character}-${index}`} className="inline-block overflow-hidden">
              <motion.span variants={letterVariants} className="inline-block">
                {character === ' ' ? '\u00a0' : character}
              </motion.span>
            </span>
          ))}
        </motion.h2>
      </div>

      {/* Bottom legal bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-ash/10">
        <p className="font-body text-[11px] text-ash/40">
          © 2026 Form &amp; Force. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link to="/coming-soon" className="font-body text-[11px] text-ash/40 hover:text-ash/70 transition-colors">
            Privacy Policy
          </Link>
          <Link to="/coming-soon" className="font-body text-[11px] text-ash/40 hover:text-ash/70 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  )
}