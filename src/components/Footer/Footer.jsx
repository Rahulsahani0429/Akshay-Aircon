import React from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube, FaSnowflake } from 'react-icons/fa'
import './Footer.css'

const serviceLinks = ['AC Repair', 'AC Installation', 'Refrigerator Repair', 'Washing Machine', 'Microwave Repair', 'RO Service', 'TV Repair', 'Geyser Repair']
const quickLinks = ['Home', 'About Us', 'Services', 'Gallery', 'Brands', 'Testimonials', 'Contact']

const Footer = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,0 L0,0 Z" fill="white" />
        </svg>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon"><FaSnowflake /></div>
                <div>
                  <span className="footer-logo-name">Akshay Aircon</span>
                  <span className="footer-logo-tag">Repairing — all kinds of —</span>
                </div>
              </div>
              <p className="footer-about">
                Your trusted home appliance repair partner in Mairwa and surrounding areas. Expert technicians, genuine parts, and best price guarantee since 10+ years.
              </p>
              <div className="footer-socials">
                {[
                  { icon: <FaFacebookF />, href: '#', color: '#1877f2' },
                  { icon: <FaInstagram />, href: '#', color: '#e1306c' },
                  { icon: <FaWhatsapp />, href: 'https://wa.me/917056286942', color: '#25D366' },
                  { icon: <FaYoutube />, href: '#', color: '#ff0000' },
                ].map((s, i) => (
                  <a key={i} href={s.href} className="footer-social-icon" style={{ '--social-color': s.color }} target="_blank" rel="noreferrer">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((l, i) => (
                  <li key={i}>
                    <a href={`#${l.toLowerCase().replace(' ', '-')}`} onClick={(e) => { e.preventDefault(); scrollTo(`#${l.toLowerCase().replace(' ', '-')}`) }}>
                      → {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h4 className="footer-col-title">Our Services</h4>
              <ul className="footer-links">
                {serviceLinks.map((s, i) => (
                  <li key={i}><a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('#services') }}>→ {s}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4 className="footer-col-title">Contact Info</h4>
              <div className="footer-contacts">
                <a href="tel:+917056286942" className="footer-contact-item">
                  <FaPhone />
                  +91 7056286942
                </a>
                <a href="mailto:support@akshayaircon.com" className="footer-contact-item">
                  <FaEnvelope />
                  support@akshayaircon.com
                </a>
                <div className="footer-contact-item">
                  <FaMapMarkerAlt />
                  Mairwa - Drauli Road, Done, Siwan, Bihar
                </div>
                <div className="footer-contact-item">
                  ⏰ Mon–Sun: 7:00 AM – 9:00 PM
                </div>
              </div>
              <a href="https://wa.me/917056286942?text=I+need+service" target="_blank" rel="noreferrer" className="footer-wa-btn">
                <FaWhatsapp /> WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>© 2024 Akshay Aircon. All Rights Reserved. Designed with ❤️ for quality service.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
