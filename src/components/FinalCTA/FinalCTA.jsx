import React from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp, FaCalendarAlt } from 'react-icons/fa'
import './FinalCTA.css'

const FinalCTA = () => {
  return (
    <section className="finalcta">
      <div className="finalcta-bg">
        <div className="wave-anim wave-1" />
        <div className="wave-anim wave-2" />
        <div className="wave-anim wave-3" />
      </div>
      <div className="container">
        <motion.div
          className="finalcta-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="finalcta-badge">🏆 Trusted by 5000+ Customers</div>
          <h2 className="finalcta-title">
            Need Appliance Repair?
            <br />
            <span>Book Your Service Today!</span>
          </h2>
          <p className="finalcta-subtitle">
            Same-day service • Genuine parts • 30-day warranty • Best prices guaranteed
          </p>
          <div className="finalcta-btns">
            <a href="tel:+917056286942" className="finalcta-call-btn">
              <FaPhone />
              Call Now: +91 7056286942
            </a>
            <a
              href="https://wa.me/917056286942?text=I+need+appliance+repair+service"
              target="_blank"
              rel="noreferrer"
              className="finalcta-wa-btn"
            >
              <FaWhatsapp />
              WhatsApp Us
            </a>
            <a
              href="#contact"
              className="finalcta-book-btn"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            >
              <FaCalendarAlt />
              Book Service
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FinalCTA
