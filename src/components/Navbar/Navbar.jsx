import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPhone, FaCalendarAlt, FaSnowflake, FaTimes } from 'react-icons/fa'
import './Navbar.css'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#brands', label: 'Brands' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLink = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <a className="navbar-logo" href="#home" onClick={() => handleLink('#home')}>
              <div className="logo-icon-wrap">
                <FaSnowflake style={{ color: 'white', fontSize: '22px' }} />
              </div>
              <div className="logo-text">
                <span className="logo-name">Akshay Aircon</span>
                <span className="logo-tagline">Repairing — all kinds of —</span>
              </div>
            </a>

            {/* Desktop Links */}
            <nav className="navbar-links">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={(e) => { e.preventDefault(); handleLink(link.href); }}>
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="navbar-ctas">
              <a href="tel:+917056286942" className="navbar-call-btn">
                <FaPhone size={12} />
                Call Now
              </a>
              <a href="#contact" className="navbar-book-btn" onClick={(e) => { e.preventDefault(); handleLink('#contact'); }}>
                <FaCalendarAlt size={12} />
                Book Service
              </a>
            </div>

            {/* Hamburger */}
            <button
              className={`navbar-hamburger ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-mobile"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <button className="mobile-close" onClick={() => setMobileOpen(false)}>
              <FaTimes />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLink(link.href); }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                {link.label}
              </motion.a>
            ))}
            <div className="mobile-ctas">
              <a href="tel:+917056286942" className="btn-primary" style={{ justifyContent: 'center' }}>
                <FaPhone size={12} /> Call Now
              </a>
              <a href="#contact" className="btn-secondary" style={{ justifyContent: 'center', background: 'rgba(255,255,255,0.1)' }} onClick={(e) => { e.preventDefault(); handleLink('#contact'); }}>
                <FaCalendarAlt size={12} /> Book Service
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
