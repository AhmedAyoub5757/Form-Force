import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import silhouette from '../../assets/images/sport-silhouette-left.jpg'
import warmFeature from '../../assets/images/sport-feature-warm.jpg'
import coolFeature from '../../assets/images/sport-feature-cool.jpg'

gsap.registerPlugin(ScrollTrigger)

const EASE = [0.16, 1, 0.3, 1]
const TABS = ['Power', 'Boxing', 'Pilates']

const PANEL_X_OFFSETS = [120, 0, -220]

const DISCIPLINES = [
  {
    id: 'power',
    tab: 'Power',
    title: 'Plyo & Iron',
    subtitle: 'Explosive lift, raw momentum.',
    sessions: '16 Sessions',
    image: silhouette,
    alt: 'Athletic woman mid-jump on a dark training floor',
    isLeftCropped: true,
  },
  {
    id: 'boxing',
    tab: 'Boxing',
    title: 'Boxing',
    subtitle: 'Power, rhythm, release.',
    sessions: '12 Sessions',
    image: warmFeature,
    alt: 'Athletic woman throwing a right cross in a dark boxing studio',
    isLeftCropped: false,
  },
  {
    id: 'pilates',
    tab: 'Pilates',
    title: 'Pilates',
    subtitle: 'Control, precision, breath.',
    sessions: '14 Sessions',
    image: coolFeature,
    alt: 'Athletic woman performing a deep spinal extension and reach on a mat',
    isLeftCropped: false,
  },
]

export default function ExploreSports() {
  const [activeTab, setActiveTab] = useState(1)
  const sectionRef = useRef(null)
  const leftPanelRef = useRef(null)
  const centerPanelRef = useRef(null)
  const rightPanelRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(leftPanelRef.current, {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(centerPanelRef.current, {
        y: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(rightPanelRef.current, {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const selectDiscipline = (index) => {
    setActiveTab(index)
  }

  const activeId = DISCIPLINES[activeTab].id

  return (
    <section
      ref={sectionRef}
      id="explore"
      className="section-rhythm relative hidden w-full min-h-screen bg-ink overflow-hidden flex-col md:flex"
      data-aos="fade-up"
    >
      <div className="pointer-events-none absolute -right-8 top-[16%] font-display text-[22vw] leading-none text-ash/[0.025]">
        PRACTICE
      </div>

      <div className="relative z-10 mb-12 flex flex-col gap-8 px-6 md:mb-16 md:px-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <motion.p
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 flex items-center gap-3 font-body text-[10px] uppercase tracking-[0.28em] text-ash/45"
          >
            <span className="h-px w-8 bg-signal" />
            Explore
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="font-display text-4xl uppercase leading-[0.9] text-ash sm:text-6xl lg:text-7xl"
          >
            Find your
            <span className="block text-ash/40">next edge.</span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
          className="max-w-sm font-body text-[13px] leading-relaxed text-ash/55 lg:pb-2"
        >
          Move between disciplines. Find the practice that brings your strongest
          self into focus.
        </motion.p>
      </div>

      <div className="relative z-20 mb-10 flex items-center justify-between border-y border-ash/10 px-6 py-3 md:mb-14 md:px-14">
        <div className="relative flex items-center gap-6 sm:gap-9">
          {TABS.map((tab, i) => (
            <motion.button
              key={tab}
              type="button"
              onClick={() => selectDiscipline(i)}
              aria-pressed={activeTab === i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
              className="relative px-1 py-2.5 font-body text-[10px] tracking-[0.12em] uppercase transition-colors duration-300 z-10 cursor-pointer sm:text-[12px]"
              style={{ color: activeTab === i ? '#b3b3b3' : 'rgba(179,179,179,0.6)' }}
            >
              {activeTab === i && (
                <motion.span
                  layoutId="disciplineRule"
                  transition={{ duration: 0.55, ease: EASE }}
                  className="absolute -bottom-0.5 left-0 h-px w-full bg-signal"
                />
              )}
              {tab}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Asymmetric multi-panel showcase */}
      <div
        className="relative w-full flex-1 flex items-center"
      >
        <motion.div
          initial={{ x: PANEL_X_OFFSETS[1] }}
          animate={{
            x: PANEL_X_OFFSETS[activeTab] ?? 0,
            transition: { duration: 0.65, ease: EASE },
          }}
          drag="x"
          dragConstraints={{ left: -260, right: 140 }}
          dragElastic={0.12}
          className="flex items-stretch gap-4 md:gap-5 cursor-grab active:cursor-grabbing"
          style={{ marginLeft: '-8%' }}
        >
          {/* Left panel, power and jump */}
          <motion.button
            type="button"
            ref={leftPanelRef}
            onClick={() => selectDiscipline(0)}
            aria-pressed={activeId === 'power'}
            aria-label={`Select ${DISCIPLINES[0].title}`}
            animate={{
              filter: activeId === 'power' ? 'blur(0px)' : 'blur(2.5px)',
              opacity: activeId === 'power' ? 1 : 0.55,
              scale: activeId === 'power' ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.45, ease: EASE }}
            className="radius-editorial-soft group relative h-[280px] w-[36%] shrink-0 overflow-hidden border border-ash/10 bg-[#151515] p-0 text-left cursor-pointer md:h-[380px] md:w-[26%]"
          >
            <img
              src={DISCIPLINES[0].image}
              alt={DISCIPLINES[0].alt}
              loading="eager"
              className="h-full w-full object-cover object-right brightness-90 transition-[filter] duration-700 group-hover:brightness-110"
              draggable={false}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(35, 95, 69, 0.16) 0%, rgba(28, 28, 28, 0.25) 55%, rgba(28, 28, 28, 0.72) 100%)',
              }}
            />
            <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
              <h3 className="font-display text-ash uppercase text-xl md:text-2xl leading-none">
                {DISCIPLINES[0].title}
              </h3>
              <p className="font-body text-[11px] text-ash/70 mt-1">
                {DISCIPLINES[0].subtitle}
              </p>
            </div>
          </motion.button>

          {/* Center panel, Boxing */}
          <motion.button
            type="button"
            ref={centerPanelRef}
            onClick={() => selectDiscipline(1)}
            aria-pressed={activeId === 'boxing'}
            aria-label={`Select ${DISCIPLINES[1].title}`}
            animate={{
              filter: activeId === 'boxing' ? 'blur(0px)' : 'blur(2.5px)',
              opacity: activeId === 'boxing' ? 1 : 0.55,
              scale: activeId === 'boxing' ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.45, ease: EASE }}
            className="radius-editorial group relative h-[340px] w-[70%] shrink-0 overflow-hidden border border-ash/15 bg-[#151515] p-0 text-left cursor-pointer shadow-[0_35px_90px_rgba(0,0,0,0.28)] md:h-[460px] md:w-[46%]"
          >
            <img
              src={DISCIPLINES[1].image}
              alt={DISCIPLINES[1].alt}
              loading="eager"
              className="h-full w-full object-cover transition-[filter] duration-700 group-hover:brightness-110"
              draggable={false}
            />
            <div
              className="absolute inset-0 mix-blend-color"
              style={{ backgroundColor: '#aa061b' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />

            <div className="absolute left-5 top-5 sm:left-7 sm:top-7 md:left-9 md:top-9">
              <h3 className="font-display text-ash uppercase text-2xl md:text-3xl leading-none">
                {DISCIPLINES[1].title}
              </h3>
              <p className="font-body text-[12px] text-ash/70 mt-1">
                {DISCIPLINES[1].subtitle}
              </p>
            </div>

            <div className="absolute bottom-5 right-5 border-b border-ash/50 pb-1 md:bottom-8 md:right-8">
              <span className="font-body text-[10px] tracking-[0.15em] uppercase text-ash/80">
                {DISCIPLINES[1].sessions}
              </span>
            </div>
          </motion.button>

          {/* Right panel, Pilates */}
          <motion.button
            type="button"
            ref={rightPanelRef}
            onClick={() => selectDiscipline(2)}
            aria-pressed={activeId === 'pilates'}
            aria-label={`Select ${DISCIPLINES[2].title}`}
            animate={{
              filter: activeId === 'pilates' ? 'blur(0px)' : 'blur(2.5px)',
              opacity: activeId === 'pilates' ? 1 : 0.55,
              scale: activeId === 'pilates' ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.45, ease: EASE }}
            className="radius-editorial-soft group relative h-[300px] w-[55%] shrink-0 overflow-hidden border border-ash/10 bg-[#151515] p-0 text-left cursor-pointer md:h-[400px] md:w-[32%]"
          >
            <img
              src={DISCIPLINES[2].image}
              alt={DISCIPLINES[2].alt}
              loading="eager"
              className="h-full w-full object-cover transition-[filter] duration-700 group-hover:brightness-110"
              draggable={false}
            />
            <div
              className="absolute inset-0 mix-blend-color"
              style={{ backgroundColor: '#235F45' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(160deg, rgba(16, 44, 119, 0.25) 0%, transparent 50%, rgba(28, 28, 28, 0.65) 100%)',
              }}
            />

            <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
              <h3 className="font-display text-ash uppercase text-2xl md:text-3xl leading-none">
                {DISCIPLINES[2].title}
              </h3>
              <p className="font-body text-[12px] text-ash/70 mt-1">
                {DISCIPLINES[2].subtitle}
              </p>
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}