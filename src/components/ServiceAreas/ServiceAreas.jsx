import React from 'react'
import { motion } from 'framer-motion'
import './ServiceAreas.css'

const areas = [
  { name: 'Mairwa', pin: '841235', x: '30%', y: '45%', main: true },
  { name: 'Siwan', pin: '841301', x: '55%', y: '30%', main: false },
  { name: 'Gopalganj', pin: '841428', x: '20%', y: '25%', main: false },
  { name: 'Bettiah', pin: '845438', x: '10%', y: '55%', main: false },
  { name: 'Gorakhpur', pin: '273001', x: '70%', y: '50%', main: false },
  { name: 'Maharajganj', pin: '273303', x: '80%', y: '28%', main: false },
  { name: 'Padrauna', pin: '274304', x: '85%', y: '62%', main: false },
  { name: 'Deoria', pin: '274001', x: '65%', y: '70%', main: false },
]

const ServiceAreas = () => {
  return (
    <section className="areas" id="service-areas">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">📍 Coverage</span>
          <h2 className="section-title">Service <span>Areas</span></h2>
          <p className="section-subtitle">We cover Mairwa and all surrounding districts. Book from anywhere!</p>
        </div>
        <div className="areas-layout">
          {/* Map Visual */}
          <div className="areas-map">
            <div className="areas-map-bg">
              {areas.map((area, i) => (
                <motion.div
                  key={i}
                  className={`area-pin ${area.main ? 'main' : ''}`}
                  style={{ left: area.x, top: area.y }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                >
                  <div className="area-pin-dot">
                    {area.main ? '🏢' : '📍'}
                  </div>
                  {area.main && <div className="area-pin-ring" />}
                  <div className="area-pin-label">{area.name}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Area List */}
          <div className="areas-list">
            <h3 className="areas-list-title">We Service These Areas:</h3>
            <div className="areas-chips">
              {areas.map((area, i) => (
                <motion.div
                  key={i}
                  className={`area-chip ${area.main ? 'main' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <span>{area.main ? '🏢' : '📍'}</span>
                  <div>
                    <strong>{area.name}</strong>
                    <small>PIN: {area.pin}</small>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="areas-cta-wrap">
              <p className="areas-nearby">+ All nearby towns & villages</p>
              <a href="tel:+917056286942" className="btn-primary">
                Check Your Area →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceAreas
