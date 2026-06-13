import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './HowItWorks.css'

const steps = [
  { num: '01', emoji: '📞', title: 'Book Service', desc: 'Call us or fill the online form to schedule your service at your convenience.' },
  { num: '02', emoji: '👨‍🔧', title: 'Technician Assigned', desc: 'A certified technician is assigned immediately and confirmed via call/SMS.' },
  { num: '03', emoji: '🏠', title: 'Home Visit', desc: 'Our technician arrives at your doorstep within the promised time slot.' },
  { num: '04', emoji: '🔍', title: 'Problem Diagnosis', desc: 'Expert diagnosis of the issue with transparent pricing before any repair starts.' },
  { num: '05', emoji: '🔧', title: 'Repair Service', desc: 'Quality repair using genuine spare parts with warranty on all work done.' },
  { num: '06', emoji: '✅', title: 'Customer Satisfaction', desc: 'Final testing, cleanup, and your satisfaction sign-off. 30-day warranty included.' },
]

const HowItWorks = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="howitworks" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">⚙️ Process</span>
          <h2 className="section-title">How It <span>Works</span></h2>
          <p className="section-subtitle">
            Simple, transparent, and hassle-free repair process from booking to completion
          </p>
        </div>

        <div className="howitworks-timeline" ref={ref}>
          {/* SVG connecting line */}
          <div className="timeline-line">
            <motion.div
              className="timeline-line-fill"
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3 }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              className={`timeline-step ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2 + 0.3, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="timeline-connector">
                <div className="timeline-dot">
                  <span>{step.num}</span>
                </div>
              </div>
              <div className="timeline-card">
                <span className="timeline-emoji">{step.emoji}</span>
                <h3 className="timeline-title">{step.title}</h3>
                <p className="timeline-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
