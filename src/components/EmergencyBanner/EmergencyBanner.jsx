import React from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp } from 'react-icons/fa'
import './EmergencyBanner.css'

const EmergencyBanner = () => {
  return (
    <section className="emergency">
      <div className="emergency-bg" />
      <div className="container">
        <motion.div
          className="emergency-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="emergency-left">
            <div className="emergency-badge">
              <span className="pulse-dot" />
              LIVE — Emergency Service Active
            </div>
            <h2 className="emergency-title">Need Urgent Repair?</h2>
            <p className="emergency-subtitle">
              24×7 Emergency Service Available — AC breakdown, fridge failure, or any appliance emergency. We respond within 2 hours!
            </p>
          </div>
          <div className="emergency-right">
            <a href="tel:+917056286942" className="emergency-call-btn">
              <FaPhone />
              Call Now: +91 7056286942
            </a>
            <a
              href="https://wa.me/917056286942?text=I+need+urgent+appliance+repair+service"
              target="_blank"
              rel="noreferrer"
              className="emergency-wa-btn"
            >
              <FaWhatsapp />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default EmergencyBanner
