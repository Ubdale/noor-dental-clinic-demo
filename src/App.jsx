import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Process from './sections/Process'
import Team from './sections/Team'
import Testimonials from './sections/Testimonials'
import Faq from './sections/Faq'
import Visit from './sections/Visit'
import StickyCta from './components/StickyCta'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Team />
        <Testimonials />
        <Faq />
        <Visit />
      </main>
      <StickyCta />
    </>
  )
}
