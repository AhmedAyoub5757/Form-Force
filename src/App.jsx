import 'aos/dist/aos.css'
import './styles/index.css'
import Hero from './components/sections/Hero'
import DailyFocus from './components/sections/DailyFocus'
import FreedomToMove from './components/sections/FreedomToMove'
import ExploreSports from './components/sections/ExploreSports'
import KnowHowYouMove from './components/sections/KnowHowYouMove'
import Recovery from './components/sections/Recovery'
import Awards from './components/sections/Awards'
import Membership from './components/sections/Membership'
import Footer from './components/sections/Footer'

function App() {
  return (
    <main className="bg-ink text-ash min-h-screen">
      <Hero />
      <DailyFocus />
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

export default App