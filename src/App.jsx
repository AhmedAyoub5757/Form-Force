import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './styles/index.css'
import { installSmoothScroll } from './lib/smoothScroll'

import Hero from './components/sections/Hero'
import MobilityJourney from './components/sections/MobilityJourney'
import FreedomToMove from './components/sections/FreedomToMove'
import ExploreSports from './components/sections/ExploreSports'
import KnowHowYouMove from './components/sections/KnowHowYouMove'
import Recovery from './components/sections/Recovery'
import Awards from './components/sections/Awards'
import Membership from './components/sections/Membership'
import Footer from './components/sections/Footer'
import PageLoader from './components/ui/PageLoader'
import CustomCursor from './components/ui/CustomCursor'
import ComingSoon from './components/pages/ComingSoon'
import NotFound from './components/pages/NotFound'

function LandingPage({ introReady }) {
  return (
    <main className="bg-ink text-ash min-h-screen">
      <Hero introReady={introReady} />
      <MobilityJourney />
      <FreedomToMove />
      <ExploreSports />
      <KnowHowYouMove />
      <Recovery />
      <Awards />
      <Membership />
      <Footer />
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const [loading, setLoading] = useState(true)
  const [introReady, setIntroReady] = useState(false)

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 650,
      easing: 'ease-out-cubic',
      offset: 80,
    })
  }, [])

  useEffect(() => installSmoothScroll(), [])

  useEffect(() => {
    AOS.refreshHard()
  }, [pathname])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1750)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence onExitComplete={() => setIntroReady(true)}>
        {loading && <PageLoader key="page-loader" />}
      </AnimatePresence>
      <Routes>
        <Route path="/" element={<LandingPage introReady={introReady} />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CustomCursor />
    </>
  )
}
