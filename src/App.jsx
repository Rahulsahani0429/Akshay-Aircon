import React, { useEffect } from 'react'
import Lenis from 'lenis'
import TopBar from './components/TopBar/TopBar'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import TrustIndicators from './components/TrustIndicators/TrustIndicators'
import Services from './components/Services/Services'
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs'
import HowItWorks from './components/HowItWorks/HowItWorks'
import ServiceCategories from './components/ServiceCategories/ServiceCategories'
import EmergencyBanner from './components/EmergencyBanner/EmergencyBanner'
import BeforeAfter from './components/BeforeAfter/BeforeAfter'
import Brands from './components/Brands/Brands'
import AMCPlans from './components/AMCPlans/AMCPlans'
import Testimonials from './components/Testimonials/Testimonials'
import TechnicianTeam from './components/TechnicianTeam/TechnicianTeam'
import WorkGallery from './components/WorkGallery/WorkGallery'
import ServiceAreas from './components/ServiceAreas/ServiceAreas'
import FAQ from './components/FAQ/FAQ'
import ContactBooking from './components/ContactBooking/ContactBooking'
import FinalCTA from './components/FinalCTA/FinalCTA'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <div className="app">
      <TopBar />
      <Navbar />
      <Hero />
      <TrustIndicators />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <ServiceCategories />
      <EmergencyBanner />
      <BeforeAfter />
      <Brands />
      <AMCPlans />
      <Testimonials />
      <TechnicianTeam />
      <WorkGallery />
      <ServiceAreas />
      <FAQ />
      <ContactBooking />
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default App
