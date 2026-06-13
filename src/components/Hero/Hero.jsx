import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaPhone, FaCalendarAlt, FaCheckCircle, FaStar, FaAward, FaTools } from 'react-icons/fa'
import heroBg from '../../assets/hero_bg_1781289668775.png'
import heroTech from '../../assets/hero_technician_1781289639336.png'
import './Hero.css'

const floatingIcons = [
  { emoji: '❄️', label: 'AC', className: 'fi-1' },
  { emoji: '🧊', label: 'Fridge', className: 'fi-2' },
  { emoji: '🌀', label: 'Washer', className: 'fi-3' },
  { emoji: '📺', label: 'LED TV', className: 'fi-4' },
  { emoji: '💧', label: 'RO', className: 'fi-5' },
  { emoji: '🔥', label: 'Microwave', className: 'fi-6' },
  { emoji: '🌫️', label: 'Chimney', className: 'fi-7' },
  { emoji: '🚿', label: 'Geyser', className: 'fi-8' },
]

const features = [
  { icon: <FaCheckCircle />, text: 'Certified & Experienced Technicians' },
  { icon: <FaStar />, text: 'Same Day Service Available' },
  { icon: <FaAward />, text: 'Genuine Spare Parts Warranty' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const Hero = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section id="home" className="hero" ref={ref}>
      {/* Background */}
      <div className="hero-bg">
        <motion.img
          src={heroBg}
          alt="Modern Home Background"
          className="hero-bg-img"
          style={{ y: bgY }}
        />
        <div className="hero-bg-overlay" />
        <div className="hero-bg-pattern" />
      </div>

      <div className="container">
        <motion.div className="hero-content" style={{ y: textY }}>
          {/* Left Content */}
          <motion.div
            className="hero-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-badge" variants={itemVariants}>
              <FaTools size={10} />
              #1 Appliance Repair Service
            </motion.div>

            <motion.h1 className="hero-title" variants={itemVariants}>
              Complete <span className="highlight">Home Appliance</span>
              <br />
              <span className="accent">Repair</span> Solutions
            </motion.h1>

            <motion.p className="hero-subtitle" variants={itemVariants}>
              Professional repair services at your doorstep. Expert technicians, genuine spare parts & best price guarantee across Mairwa, Siwan & Gopalganj.
            </motion.p>

            <motion.div className="hero-features" variants={itemVariants}>
              {features.map((f, i) => (
                <div className="hero-feature" key={i}>
                  <div className="hero-feature-icon">{f.icon}</div>
                  {f.text}
                </div>
              ))}
            </motion.div>

            <motion.div className="hero-ctas" variants={itemVariants}>
              <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <FaCalendarAlt size={13} />
                Book Service Now
              </a>
              <a href="tel:+917056286942" className="btn-secondary">
                <FaPhone size={13} />
                Call Technician
              </a>
            </motion.div>

            <motion.div className="hero-stats" variants={itemVariants}>
              {[
                { num: '5000+', label: 'Repairs Done' },
                { num: '10+', label: 'Years Exp.' },
                { num: '2000+', label: 'Customers' },
              ].map((s, i) => (
                <div className="hero-stat" key={i}>
                  <div className="hero-stat-num">{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <div className="hero-floating-icons">
              {floatingIcons.map((icon, i) => (
                <div key={i} className={`floating-icon ${icon.className}`}>
                  <span>{icon.emoji}</span>
                  <span>{icon.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-tech-wrap">
              <img src={heroTech} alt="Expert AC Technician" className="hero-tech-img" />

              <div className="hero-tech-badge">
                <div className="tech-badge-icon">🏆</div>
                <div className="tech-badge-text">
                  <span>Akshay Kumar</span>
                  <span>Lead Technician • 10+ Years</span>
                </div>
              </div>

              <div className="hero-rating-badge">
                <div className="rating-stars">★★★★★</div>
                <div className="rating-num">4.9</div>
                <div className="rating-label">Google Rating</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave */}
      <div className="hero-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  )
}

export default Hero
