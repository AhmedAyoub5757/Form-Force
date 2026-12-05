import { useState, useRef, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import silhouette from '../../assets/images/sport-silhouette-left.jpg'
import warmFeature from '../../assets/images/sport-feature-warm.jpg'
import coolFeature from '../../assets/images/sport-feature-cool.jpg'

gsap.registerPlugin(ScrollTrigger)

const EASE = [0.16, 1, 0.3, 1]
const TABS = ['Strength', 'Boxing', 'Pilates']

const PANEL_X_OFFSETS = [120, 0, -220]

const DISCIPLINES = [
  {
    id: 'strength',
    tab: 'Strength',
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
  const controls = useAnimation()
  const sectionRef = useRef(null)
  const rowRef = useRef(null)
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
    controls.start({
      x: PANEL_X_OFFSETS[index] ?? 0,
      transition: { duration: 0.65, ease: EASE },
    })
  }

  const activeId = DISCIPLINES[activeTab].id

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-ink overflow-hidden flex flex-col py-20 md:py-28"
    >
      <div className="absolute top-10 left-8 md:left-14 font-body text-[11px] tracking-[0.3em] text-ash/40 uppercase z-10">
        04 — Explore
      </div>

      {/* Header */}
      <div className="text-center mb-8 md:mb-10 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display uppercase leading-[0.95] text-ash text-4xl md:text-6xl lg:text-7xl"
        >
          Explore Your Freedom
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="font-display uppercase leading-[0.95] text-ash/40 text-4xl md:text-6xl lg:text-7xl"
        >
          To Move In Any Sport
        </motion.h2>
      </div>

      {/* Segmented filter tab strip (restored styling + active filtering) */}
      <div className="flex justify-center mb-12 md:mb-16 px-6 z-20">
        <div className="relative flex items-center gap-1 bg-ash/[0.06] border border-ash/10 rounded-full p-1.5">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              type="button"
              onClick={() => selectDiscipline(i)}
              className="relative px-5 py-2.5 font-body text-[12px] tracking-[0.1em] uppercase rounded-full transition-colors duration-300 z-10 cursor-pointer"
              style={{ color: activeTab === i ? '#1c1c1c' : 'rgba(179,179,179,0.6)' }}
            >
              {activeTab === i && (
                <motion.span
                  layoutId="activeTabPill"
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0 bg-ash rounded-full -z-10"
                />
              )}
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric multi-panel showcase — draggable & filter-linked */}
      <div className="relative w-full flex-1 flex items-center">
        <motion.div
          ref={rowRef}
          animate={controls}
          initial={{ x: 0 }}
          drag="x"
          dragConstraints={{ left: -260, right: 140 }}
          dragElastic={0.12}
          className="flex items-stretch gap-4 md:gap-5 cursor-grab active:cursor-grabbing"
          style={{ marginLeft: '-8%' }}
        >
          {/* Left Panel — Strength / Jump (natural color, no monochrome) */}
          <motion.div
            ref={leftPanelRef}
            onClick={() => selectDiscipline(0)}
            animate={{
              filter: activeId === 'strength' ? 'blur(0px)' : 'blur(2.5px)',
              opacity: activeId === 'strength' ? 1 : 0.55,
              scale: activeId === 'strength' ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative w-[36%] md:w-[26%] shrink-0 h-[280px] md:h-[380px] rounded-3xl overflow-hidden cursor-pointer"
          >
            <img
              src={DISCIPLINES[0].image}
              alt={DISCIPLINES[0].alt}
              className="w-full h-full object-cover object-right brightness-90"
              draggable={false}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(35, 95, 69, 0.16) 0%, rgba(28, 28, 28, 0.25) 55%, rgba(28, 28, 28, 0.72) 100%)',
              }}
            />
            <div className="absolute top-6 left-6">
              <h3 className="font-display text-ash uppercase text-xl md:text-2xl leading-none">
                {DISCIPLINES[0].title}
              </h3>
              <p className="font-body text-[11px] text-ash/70 mt-1">
                {DISCIPLINES[0].subtitle}
              </p>
            </div>
          </motion.div>

          {/* Center Panel — Primary warm/crimson feature (Boxing) */}
          <motion.div
            ref={centerPanelRef}
            onClick={() => selectDiscipline(1)}
            animate={{
              filter: activeId === 'boxing' ? 'blur(0px)' : 'blur(2.5px)',
              opacity: activeId === 'boxing' ? 1 : 0.55,
              scale: activeId === 'boxing' ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative w-[70%] md:w-[46%] shrink-0 h-[340px] md:h-[460px] rounded-3xl overflow-hidden cursor-pointer"
          >
            <img
              src={DISCIPLINES[1].image}
              alt={DISCIPLINES[1].alt}
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div
              className="absolute inset-0 mix-blend-color"
              style={{ backgroundColor: '#aa061b' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />

            <div className="absolute top-6 left-6 md:top-8 md:left-8">
              <h3 className="font-display text-ash uppercase text-2xl md:text-3xl leading-none">
                {DISCIPLINES[1].title}
              </h3>
              <p className="font-body text-[12px] text-ash/70 mt-1">
                {DISCIPLINES[1].subtitle}
              </p>
            </div>

            <div className="absolute bottom-5 right-5 md:bottom-6 md:right-6 bg-ink/80 backdrop-blur-md border border-ash/15 rounded-full px-4 py-2">
              <span className="font-body text-[10px] tracking-[0.15em] uppercase text-ash/80">
                {DISCIPLINES[1].sessions}
              </span>
            </div>
          </motion.div>

          {/* Right Panel — Cool emerald/cobalt Pilates */}
          <motion.div
            ref={rightPanelRef}
            onClick={() => selectDiscipline(2)}
            animate={{
              filter: activeId === 'pilates' ? 'blur(0px)' : 'blur(2.5px)',
              opacity: activeId === 'pilates' ? 1 : 0.55,
              scale: activeId === 'pilates' ? 1.01 : 0.98,
            }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative w-[55%] md:w-[32%] shrink-0 h-[300px] md:h-[400px] rounded-3xl overflow-hidden cursor-pointer"
          >
            <img
              src={DISCIPLINES[2].image}
              alt={DISCIPLINES[2].alt}
              className="w-full h-full object-cover"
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

            <div className="absolute top-6 left-6 md:top-8 md:left-8">
              <h3 className="font-display text-ash uppercase text-2xl md:text-3xl leading-none">
                {DISCIPLINES[2].title}
              </h3>
              <p className="font-body text-[12px] text-ash/70 mt-1">
                {DISCIPLINES[2].subtitle}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}