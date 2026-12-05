import 'aos/dist/aos.css'
import './styles/index.css'
import Hero from './components/sections/Hero'
import DailyFocus from './components/sections/DailyFocus'
import FreedomToMove from './components/sections/FreedomToMove'
import ExploreSports from './components/sections/ExploreSports'
import KnowHowYouMove from './components/sections/KnowHowYouMove'

function App() {
  return (
    <main className="bg-ink text-ash min-h-screen">
      <Hero />
      <DailyFocus />
      <FreedomToMove />
      <ExploreSports />
      <KnowHowYouMove />
    </main>
  )
}

export default App