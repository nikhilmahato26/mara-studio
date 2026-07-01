import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import ComboOffer from './components/ComboOffer'
import PriceMenu from './components/PriceMenu'
import Gallery from './components/Gallery'
import Inspiration from './components/Inspiration'
import Testimonials from './components/Testimonials'
import InstagramFeed from './components/InstagramFeed'
import Process from './components/Process'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <ComboOffer />
        <PriceMenu />
        <Gallery />
        <Inspiration />
        <Testimonials />
        <InstagramFeed />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
