import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Features } from './components/Features'
import { Testimonials } from './components/Testimonials'
import { LogoCarousel } from './components/LogoCarousel'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <Header />
      <main className="w-full">
        <Hero />
        <Features />
        <Testimonials />
        <LogoCarousel />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
