import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp, FaCalendarAlt, FaUser, FaMapMarkerAlt, FaComment } from 'react-icons/fa'
import './ContactBooking.css'

const services = [
  'AC Repair', 'AC Installation', 'AC Gas Refilling', 'Refrigerator Repair',
  'Washing Machine Repair', 'Microwave Repair', 'Water Purifier / RO Service',
  'LED/Smart TV Repair', 'Geyser / Water Heater', 'Chimney Repair', 'Air Cooler Repair',
  'Other Service',
]

const ContactBooking = () => {
  const [form, setForm] = useState({ name: '', phone: '', service: '', location: '', time: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `*New Booking Request*%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0ALocation: ${form.location}%0APreferred Time: ${form.time}%0AMessage: ${form.message}`
    window.open(`https://wa.me/917056286942?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-layout">
          {/* Info Side */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge" style={{ color: 'rgba(255,255,255,0.8)', borderColor: 'rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)' }}>
              📞 Get In Touch
            </span>
            <h2 className="contact-title">Book Your <span>Service</span> Today</h2>
            <p className="contact-subtitle">
              Fill in the form and we'll get back to you within 15 minutes, or reach us directly.
            </p>

            <div className="contact-details">
              {[
                { icon: <FaPhone />, label: 'Call / WhatsApp', value: '+91 7056286942', href: 'tel:+917056286942' },
                { icon: '📧', label: 'Email Support', value: 'support@akshayaircon.com', href: 'mailto:support@akshayaircon.com' },
                { icon: <FaMapMarkerAlt />, label: 'Service Center', value: 'Mairwa - Drauli Road, Done, Bihar', href: null },
                { icon: '⏰', label: 'Working Hours', value: 'Mon - Sun: 7:00 AM - 9:00 PM', href: null },
              ].map((item, i) => (
                <div key={i} className="contact-detail-item">
                  <div className="contact-detail-icon">{item.icon}</div>
                  <div>
                    <span className="contact-detail-label">{item.label}</span>
                    {item.href
                      ? <a href={item.href} className="contact-detail-value">{item.value}</a>
                      : <span className="contact-detail-value">{item.value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/917056286942?text=I+want+to+book+a+service"
              target="_blank"
              rel="noreferrer"
              className="wa-float-btn"
            >
              <FaWhatsapp size={22} />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form Side */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact-form-card">
              <h3 className="form-title">Book Service Now</h3>
              {submitted ? (
                <div className="form-success">
                  <span>✅</span>
                  <strong>Booking Sent!</strong>
                  <p>We'll call you within 15 minutes to confirm.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name"><FaUser size={11} /> Full Name</label>
                      <input id="name" name="name" type="text" placeholder="Your full name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone"><FaPhone size={11} /> Phone Number</label>
                      <input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="service">🔧 Service Required</label>
                      <select id="service" name="service" value={form.service} onChange={handleChange} required>
                        <option value="">Select a service</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="location"><FaMapMarkerAlt size={11} /> Your Location</label>
                      <input id="location" name="location" type="text" placeholder="City / Area / PIN" value={form.location} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="time"><FaCalendarAlt size={11} /> Preferred Date & Time</label>
                    <input id="time" name="time" type="datetime-local" value={form.time} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message"><FaComment size={11} /> Message (Optional)</label>
                    <textarea id="message" name="message" placeholder="Describe your appliance issue..." rows={3} value={form.message} onChange={handleChange} />
                  </div>
                  <div className="form-btns">
                    <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                      Submit Request
                    </button>
                    <a
                      href="https://wa.me/917056286942?text=I+need+service+booking+help"
                      target="_blank"
                      rel="noreferrer"
                      className="wa-btn-form"
                    >
                      <FaWhatsapp size={18} />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactBooking
