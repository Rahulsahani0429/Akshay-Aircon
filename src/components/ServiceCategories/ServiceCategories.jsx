import React from 'react'
import { motion } from 'framer-motion'
import './ServiceCategories.css'

const categories = [
  { emoji: '❄️', title: 'Split AC', sub: 'All brands & capacities' },
  { emoji: '🪟', title: 'Window AC', sub: 'Repair & maintenance' },
  { emoji: '🏢', title: 'Cassette AC', sub: 'Commercial ceiling units' },
  { emoji: '🧊', title: 'Single Door Fridge', sub: 'All models serviced' },
  { emoji: '🍱', title: 'Double Door Fridge', sub: 'Frost-free repairs' },
  { emoji: '↔️', title: 'Side-by-Side Fridge', sub: 'Premium models' },
  { emoji: '🔄', title: 'Front Load Washer', sub: 'PCB & motor repairs' },
  { emoji: '⬆️', title: 'Top Load Washer', sub: 'Agitator & pump fix' },
  { emoji: '💧', title: 'RO Water Purifier', sub: 'Filter change & service' },
  { emoji: '🔥', title: 'Microwave Oven', sub: 'All brands repaired' },
  { emoji: '🌫️', title: 'Kitchen Chimney', sub: 'Motor & mesh service' },
  { emoji: '📺', title: 'Smart TV', sub: 'Panel & board repairs' },
  { emoji: '🚿', title: 'Water Heater', sub: 'Element & thermostat' },
  { emoji: '💨', title: 'Air Cooler', sub: 'Pump & motor repair' },
]

const ServiceCategories = () => {
  return (
    <section className="svccat" id="categories">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">🏆 Category Showcase</span>
          <h2 className="section-title">Service <span>Categories</span></h2>
          <p className="section-subtitle">
            Premium repair solutions for every home appliance category
          </p>
        </div>
        <div className="svccat-grid">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              className="svccat-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 7) * 0.07, duration: 0.4 }}
              whileHover={{
                rotateY: 8,
                rotateX: -4,
                scale: 1.04,
                transition: { duration: 0.2 },
              }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            >
              <div className="svccat-emoji">{cat.emoji}</div>
              <h3 className="svccat-title">{cat.title}</h3>
              <p className="svccat-sub">{cat.sub}</p>
              <div className="svccat-hover-overlay" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCategories
