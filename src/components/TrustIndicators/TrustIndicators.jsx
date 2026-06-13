import React, { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaTools, FaStar, FaUsers, FaHeadset } from 'react-icons/fa'
import './TrustIndicators.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: <FaTools />, num: 5000, suffix: '+', label: 'Repairs Completed', color: '#003087' },
  { icon: <FaStar />, num: 10, suffix: '+', label: 'Years Experience', color: '#E31B23' },
  { icon: <FaUsers />, num: 2000, suffix: '+', label: 'Happy Customers', color: '#FFB800' },
  { icon: <FaHeadset />, num: 24, suffix: '/7', label: 'Support Available', color: '#003087' },
]

const Counter = ({ num, suffix }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    const el = ref.current
    gsap.fromTo(el, { textContent: 0 }, {
      textContent: num,
      duration: 2,
      ease: 'power2.out',
      snap: { textContent: 1 },
      onUpdate: function () {
        el.textContent = Math.ceil(Number(el.textContent)).toLocaleString() + suffix
      },
    })
  }, [inView, num, suffix])

  return <span ref={ref} className="stat-num">0</span>
}

const TrustIndicators = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="trust" id="about">
      <div className="container">
        <div className="trust-grid" ref={ref}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="trust-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="trust-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="trust-info">
                <Counter num={stat.num} suffix={stat.suffix} />
                <span className="trust-label">{stat.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustIndicators
