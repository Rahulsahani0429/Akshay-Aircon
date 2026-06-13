import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaUserCheck, FaCertificate, FaClock, FaDollarSign, FaShieldAlt, FaHome
} from 'react-icons/fa'
import './WhyChooseUs.css'

const reasons = [
  {
    icon: <FaUserCheck />,
    title: 'Certified Technicians',
    desc: 'All our technicians are professionally trained, certified, and background-verified for your safety.',
    color: '#003087',
    dir: 'left',
  },
  {
    icon: <FaCertificate />,
    title: 'Genuine Spare Parts',
    desc: 'We use only authentic, manufacturer-approved spare parts to ensure long-lasting repairs.',
    color: '#E31B23',
    dir: 'up',
  },
  {
    icon: <FaClock />,
    title: 'Same Day Service',
    desc: 'Book before noon, get service the same day. We respect your time and keep you cool.',
    color: '#FFB800',
    dir: 'right',
  },
  {
    icon: <FaDollarSign />,
    title: 'Affordable Pricing',
    desc: 'Transparent pricing with no hidden charges. Best price guarantee on all services.',
    color: '#003087',
    dir: 'left',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Service Warranty',
    desc: '30-day service warranty on all repairs. If it breaks again, we fix it free of charge.',
    color: '#E31B23',
    dir: 'up',
  },
  {
    icon: <FaHome />,
    title: 'Doorstep Support',
    desc: 'No need to leave home. Our technicians come to you, wherever you are in our service area.',
    color: '#FFB800',
    dir: 'right',
  },
]

const getVariant = (dir) => {
  const offsets = { left: { x: -60, y: 0 }, right: { x: 60, y: 0 }, up: { x: 0, y: 60 } }
  return {
    hidden: { opacity: 0, ...offsets[dir] },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }
}

const WhyChooseUs = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="why" id="why-us">
      <div className="why-bg-decoration" />
      <div className="container">
        <div className="section-header">
          <span className="section-badge">⭐ Why Us</span>
          <h2 className="section-title">Why Choose <span>Akshay Aircon?</span></h2>
          <p className="section-subtitle">
            We don't just repair appliances — we build trust, one service at a time.
          </p>
        </div>
        <div className="why-grid" ref={ref}>
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              className="why-card"
              variants={getVariant(r.dir)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, boxShadow: `0 24px 60px ${r.color}22` }}
            >
              <div className="why-card-icon" style={{ background: `${r.color}15`, color: r.color }}>
                {r.icon}
              </div>
              <h3 className="why-card-title">{r.title}</h3>
              <p className="why-card-desc">{r.desc}</p>
              <div className="why-card-line" style={{ background: `linear-gradient(90deg, ${r.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
