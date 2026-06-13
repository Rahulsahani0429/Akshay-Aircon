import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaSnowflake, FaPlug, FaWind, FaThermometerHalf, FaTshirt,
  FaFire, FaTint, FaDesktop, FaTv, FaLeaf, FaCog, FaHome,
  FaBolt, FaFan, FaShower, FaWater
} from 'react-icons/fa'
import './Services.css'

const services = [
  { id: '01', icon: <FaSnowflake />, title: 'AC Repair', desc: 'All brands, all models' },
  { id: '02', icon: <FaPlug />, title: 'AC Installation', desc: 'Split & Window AC setup' },
  { id: '03', icon: <FaWind />, title: 'AC Gas Refilling', desc: 'R22, R32, R410A gas' },
  { id: '04', icon: <FaThermometerHalf />, title: 'Refrigerator Repair', desc: 'All types of fridge' },
  { id: '05', icon: <FaThermometerHalf />, title: 'Deep Freezer Repair', desc: 'Commercial & home use' },
  { id: '06', icon: <FaTshirt />, title: 'Washing Machine', desc: 'Front & top load repair' },
  { id: '07', icon: <FaFire />, title: 'Microwave Repair', desc: 'All brands serviced' },
  { id: '08', icon: <FaTint />, title: 'Water Purifier', desc: 'RO service & filter change' },
  { id: '09', icon: <FaWater />, title: 'Water Dispenser', desc: 'Hot & cold dispensers' },
  { id: '10', icon: <FaWind />, title: 'Chimney Repair', desc: 'Kitchen chimney service' },
  { id: '11', icon: <FaTv />, title: 'LED TV Repair', desc: 'All screen sizes fixed' },
  { id: '12', icon: <FaDesktop />, title: 'Smart TV Install', desc: 'Mounting & setup' },
  { id: '13', icon: <FaShower />, title: 'Water Heater Repair', desc: 'Geyser & instant heater' },
  { id: '14', icon: <FaShower />, title: 'Geyser Installation', desc: 'Safe certified fitting' },
  { id: '15', icon: <FaFan />, title: 'Air Cooler Repair', desc: 'Desert & window coolers' },
  { id: '16', icon: <FaLeaf />, title: 'Air Purifier Repair', desc: 'HEPA filter services' },
  { id: '17', icon: <FaCog />, title: 'Dishwasher Repair', desc: 'All major brands' },
  { id: '18', icon: <FaFire />, title: 'Gas Stove Repair', desc: 'Burner & regulator fix' },
  { id: '19', icon: <FaBolt />, title: 'Induction Cooktop', desc: 'Repair & servicing' },
  { id: '20', icon: <FaFan />, title: 'Ceiling Fan Repair', desc: 'Motor & speed fix' },
  { id: '21', icon: <FaFan />, title: 'Exhaust Fan Repair', desc: 'Kitchen & bathroom fans' },
  { id: '22', icon: <FaSnowflake />, title: 'Commercial AC', desc: 'Office & shop AC service' },
  { id: '23', icon: <FaSnowflake />, title: 'VRV / VRF Service', desc: 'Industrial AC systems' },
  { id: '24', icon: <FaHome />, title: 'AMC Contract', desc: 'Annual maintenance plans' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { delay: (i % 6) * 0.08, duration: 0.5, ease: 'easeOut' }
  }),
}

const Services = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">🔧 What We Fix</span>
          <h2 className="section-title">Our <span>Services</span></h2>
          <p className="section-subtitle">
            Complete home appliance repair & installation services with 24 specialized service categories
          </p>
        </div>
        <div className="services-grid" ref={ref}>
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              className="service-card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,48,135,0.18)' }}
            >
              <div className="service-card-num">{service.id}</div>
              <div className="service-card-icon">{service.icon}</div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.desc}</p>
              <div className="service-card-arrow">→</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
