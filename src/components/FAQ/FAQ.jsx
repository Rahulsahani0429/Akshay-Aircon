import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './FAQ.css'

const faqs = [
  { q: 'How much does AC service cost?', a: 'AC service starts from ₹299 for basic servicing. Deep cleaning costs ₹499-₹799, and gas refilling is ₹800-₹1500 depending on gas type (R22/R32/R410A). All pricing is transparent with no hidden charges.' },
  { q: 'Do you provide home service?', a: 'Yes! We provide 100% doorstep service. Our technicians come to your home, office, or shop. Simply book online or call us, and we will send a certified technician to your location.' },
  { q: 'Do you provide warranty on repairs?', a: 'Yes, we provide 30-day service warranty on all repairs. If the same problem recurs within 30 days, we will fix it free of charge. AMC customers get extended warranty benefits.' },
  { q: 'Which brands do you repair?', a: 'We service all major brands including Samsung, LG, Whirlpool, Voltas, Daikin, Godrej, Panasonic, Haier, Hitachi, Blue Star, Carrier, IFB, Lloyd, and many more.' },
  { q: 'How quickly can I get service?', a: 'We offer Same Day Service for bookings made before 2 PM. For emergency repairs, we respond within 2-3 hours. You can also schedule service for a convenient future time slot.' },
  { q: 'What areas do you cover?', a: 'We cover Mairwa, Siwan, Gopalganj, Bettiah, Gorakhpur, Maharajganj, Padrauna, Deoria and all nearby towns and villages. Call us to confirm your area.' },
]

const FAQ = () => {
  const [open, setOpen] = useState(null)

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">❓ FAQ</span>
          <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          <p className="section-subtitle">Everything you need to know about our services</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className={`faq-item ${open === i ? 'open' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                <span>{faq.q}</span>
                <motion.span
                  className="faq-icon"
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                  >
                    <p>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
