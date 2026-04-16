import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Reviews from './components/Reviews'
import BookingForm from './components/BookingForm'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    // Scroll to section if hash is present
    const hash = window.location.hash
    if (hash) {
      const element = document.querySelector(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

  return (
    <div className="bg-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <BookingForm />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
