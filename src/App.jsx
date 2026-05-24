import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Mission from './components/sections/Mission.jsx'
import Campaigns from './components/sections/Campaigns.jsx'
import Impact from './components/sections/Impact.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Campaigns />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
