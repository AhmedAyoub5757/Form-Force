import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useAnimationControls, useInView } from 'framer-motion'
import { gsap } from '../../lib/gsap'
import { DoubleArrowUp, ArrowRightCircle } from '../ui/Icons'
import bgBokeh from '../../assets/images/hero-bg-bokeh.jpg'
import subject from '../../assets/images/hero-subject.png'
import brandLogo from '../../assets/images/form-and-force-logo.svg'

const EASE = [0.16, 1, 0.3, 1]

const NAV_LINKS = [
  { label: 'Range', to: '#range-of-motion' },
  { label: 'Studio', to: '#philosophy' },
  { label: 'Programs', to: '#explore' },
  { label: 'Membership', to: '#membership' },
]

const backgroundVariants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.88, ease: EASE },
  },
}

const backgroundImageVariants = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.82, ease: EASE },
  },
}

const subjectVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.92,
    filter: 'blur(12px)',
    clipPath: 'inset(0 100% 0 0)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.86, delay: 0.92, ease: EASE },
  },
}

const titleVariants = {
  hidden: { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 0.75, delay: 1.8, ease: EASE },
  },
}

const outlineTitleVariants = {
  hidden: { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 0.75, delay: 1.94, ease: EASE },
  },
}

const statsVariants = {
  hidden: { opacity: 0, x: -40, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.68, delay: 2.56, ease: EASE },
  },
}

const sideTitleVariants = {
  hidden: { opacity: 0, x: 35, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.68, delay: 2.8, ease: EASE },
  },
}

const dockVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: 3.22,
      delayChildren: 0.16,
      staggerChildren: 0.12,
      duration: 0.7,
      ease: EASE,
    },
  },
}

const brandVariants = {
  hidden: { opacity: 0, x: -24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, delay: 2.7, ease: EASE },
  },
}

const accessVariants = {
  hidden: { opacity: 0, x: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, delay: 2.88, ease: EASE },
  },
}

const dockChild = {
  hidden: (direction) => ({
    opacity: 0,
    x: direction,
    y: direction === 0 ? 10 : 0,
    filter: 'blur(6px)',
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: EASE },
  },
}

export default function Hero({ introReady }) {
  const sectionRef = useRef(null)
  const blobRef = useRef(null)
  const controls = useAnimationControls()
  const isHeroInView = useInView(sectionRef, { once: true, amount: 0.15 })

  useEffect(() => {
    if (introReady && isHeroInView) controls.start('visible')
  }, [controls, introReady, isHeroInView])

  useEffect(() => {
    if (!introReady || !isHeroInView || !blobRef.current) return undefined

    const tween = gsap.to(blobRef.current, {
      x: 40,
      y: -30,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => tween.kill()
  }, [introReady, isHeroInView])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      <motion.div
        initial="hidden"
        animate={controls}
        variants={backgroundVariants}
        className="absolute inset-0 z-0"
      >
        <motion.img
          src={bgBokeh}
          alt=""
          initial="hidden"
          animate={controls}
          variants={backgroundImageVariants}
          className="h-full w-full object-cover opacity-45"
        />
        <div
          ref={blobRef}
          className="absolute left-1/3 top-1/4 h-[500px] w-[500px] rounded-full opacity-25 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #aa061b, transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/45 to-ink/90" />
      </motion.div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={subjectVariants}
        className="pointer-events-none absolute bottom-0 left-1/2 z-20 w-[76%] max-w-[650px] -translate-x-1/2 md:w-[45%]"
      >
        <img
          src={subject}
          alt="Athlete lifting a barbell"
          className="h-auto w-full object-contain"
          style={{
            maskImage: 'linear-gradient(to bottom, black 68%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 68%, transparent 100%)',
          }}
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={titleVariants}
        className="pointer-events-none absolute bottom-[4%] left-0 z-10 w-full select-none"
      >
        <h1
          className="whitespace-nowrap text-center font-display uppercase leading-none text-ash"
          style={{ fontSize: 'clamp(4rem, 16vw, 13rem)' }}
        >
          RAW POWER
        </h1>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={outlineTitleVariants}
        className="pointer-events-none absolute bottom-[4%] left-0 z-[25] w-full select-none"
      >
        <h2
          aria-hidden="true"
          className="whitespace-nowrap text-center font-display uppercase leading-none"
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
        </h2>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={statsVariants}
        className="radius-editorial-tight absolute left-[5%] top-[25%] z-30 flex items-center gap-4 border border-ash/15 bg-ink/45 px-4 py-3 backdrop-blur-xl md:left-[9%] md:px-5"
      >
        <div className="font-body leading-tight">
          <p className="text-[9px] uppercase tracking-[0.2em] text-ash/60">
            Members transformed
          </p>
          <p className="font-display text-3xl text-ash">
            2,400<span className="ml-1 align-top text-sm">+</span>
          </p>
        </div>
        <div className="flex items-center gap-1 text-signal">
          <DoubleArrowUp className="h-4 w-4" />
          <span className="font-body text-xs">18%</span>
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={sideTitleVariants}
        className="absolute right-[5%] top-[21%] z-30 max-w-[210px] text-right md:right-[10%] md:max-w-[280px]"
      >
        <h2 className="font-display text-3xl uppercase leading-[0.9] text-ash sm:text-4xl md:text-5xl">
          Built for
          <span className="block text-signal">Her</span>
        </h2>
      </motion.div>

      <motion.a
        href="#hero"
        aria-label="Form and Force home"
        initial="hidden"
        animate={controls}
        variants={brandVariants}
        className="absolute left-6 top-6 z-40 flex items-center gap-2.5 text-ash md:left-10 md:top-8"
      >
        <img src={brandLogo} alt="" className="h-9 w-9 object-contain md:h-11 md:w-11" />
        <span className="font-body text-[10px] uppercase leading-tight tracking-[0.16em] md:text-[11px]">
          Form &amp;
          <span className="block text-ash/55">Force</span>
        </span>
      </motion.a>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={accessVariants}
        className="absolute right-6 top-6 z-40 md:right-10 md:top-8"
      >
        <Link
          to="/coming-soon"
          className="group flex items-center gap-2 border-b border-ash/30 pb-2 font-body text-[9px] uppercase tracking-[0.14em] text-ash transition-colors hover:border-signal hover:text-white sm:text-[10px]"
        >
          <span>Access</span>
          <span className="flex h-7 w-7 items-center justify-center bg-signal text-ash transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#d12035] group-hover:shadow-[0_0_22px_rgba(170,6,27,0.5)]">
            <ArrowRightCircle className="h-4 w-4" />
          </span>
        </Link>
      </motion.div>

      <motion.nav
        aria-label="Main navigation"
        initial="hidden"
        animate={controls}
        variants={dockVariants}
        className="hero-dock absolute bottom-[5.5%] left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-[760px] -translate-x-1/2 items-center justify-center gap-0.5 px-1 sm:gap-2 md:gap-4"
      >
        {NAV_LINKS.map((link, index) => (
          <motion.div
            key={link.to}
            custom={index % 2 === 0 ? -14 : 14}
            variants={dockChild}
          >
            <Link
              to={link.to}
              className="hero-dock-link whitespace-nowrap px-2 py-3 font-body text-[8px] uppercase tracking-[0.08em] text-ash/65 sm:px-4 sm:text-[9px] md:px-6 md:text-[10px] md:tracking-[0.16em]"
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
      </motion.nav>
    </section>
  )
}
