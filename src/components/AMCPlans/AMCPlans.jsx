import React from 'react'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaStar } from 'react-icons/fa'
import './AMCPlans.css'

const plans = [
  {
    name: 'Silver Plan',
    price: '₹1,999',
    period: '/year',
    badge: null,
    color: '#6b7a99',
    features: [
      '2 AC Services/Year',
      'Regular Maintenance Check',
      '10% Discount on Parts',
      'Email Support',
      'Extended Appliance Life',
    ],
    missing: ['Priority Service', '24/7 Phone Support'],
  },
  {
    name: 'Gold Plan',
    price: '₹3,499',
    period: '/year',
    badge: 'Most Popular',
    color: '#FFB800',
    features: [
      '4 AC Services/Year',
      'Priority Service',
      'Regular Maintenance Check',
      '20% Discount on Parts',
      '24/7 Phone Support',
      'Extended Appliance Life',
    ],
    missing: [],
  },
  {
    name: 'Platinum Plan',
    price: '₹5,999',
    period: '/year',
    badge: 'Best Value',
    color: '#003087',
    features: [
      'Unlimited AC Services',
      'Top Priority Service',
      'Quarterly Maintenance',
      '30% Discount on Parts',
      '24/7 Emergency Support',
      'Free Filter Replacement',
      'Extended Appliance Life',
    ],
    missing: [],
  },
]

const AMCPlans = () => {
  return (
    <section className="amc" id="amc">
      <div className="amc-bg" />
      <div className="container">
        <div className="section-header">
          <span className="section-badge">📋 AMC</span>
          <h2 className="section-title" style={{ color: 'white' }}>Annual Maintenance <span style={{ color: 'var(--gold)' }}>Plans</span></h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Protect your appliances year-round with our comprehensive AMC packages
          </p>
        </div>
        <div className="amc-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className={`amc-card ${plan.badge === 'Most Popular' ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {plan.badge && (
                <div className="amc-badge" style={{ background: plan.color === '#FFB800' ? 'var(--gold)' : 'var(--accent)' }}>
                  <FaStar size={10} /> {plan.badge}
                </div>
              )}
              <div className="amc-plan-name">{plan.name}</div>
              <div className="amc-price">
                <span className="amc-price-num">{plan.price}</span>
                <span className="amc-price-period">{plan.period}</span>
              </div>
              <ul className="amc-features">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="amc-feature">
                    <FaCheckCircle style={{ color: '#4dff91', flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
                {plan.missing.map((f, fi) => (
                  <li key={fi} className="amc-feature missing">
                    <span style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0, fontSize: '14px' }}>✕</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="amc-cta"
                style={{ background: plan.color === '#FFB800' ? 'var(--gold)' : plan.color === '#003087' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AMCPlans
