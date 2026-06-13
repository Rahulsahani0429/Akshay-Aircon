import React, { useState } from 'react'
import { motion } from 'framer-motion'
import beforeAfterImg from '../../assets/before_after_ac_1781289890634.png'
import './BeforeAfter.css'

const slides = [
  { label: 'AC Unit', before: 'Clogged & Dusty', after: 'Sparkling Clean', img: beforeAfterImg },
  { label: 'Refrigerator', before: 'Not Cooling', after: 'Perfectly Fixed', img: beforeAfterImg },
  { label: 'Washing Machine', before: 'Not Draining', after: 'Working Like New', img: beforeAfterImg },
]

const BeforeAfter = () => {
  const [active, setActive] = useState(0)
  const [sliderPos, setSliderPos] = useState(50)
  const [dragging, setDragging] = useState(false)

  const handleMouseMove = (e) => {
    if (!dragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = Math.min(Math.max((x / rect.width) * 100, 5), 95)
    setSliderPos(pct)
  }
  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const pct = Math.min(Math.max((x / rect.width) * 100, 5), 95)
    setSliderPos(pct)
  }

  return (
    <section className="beforeafter" id="before-after">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">📸 Results</span>
          <h2 className="section-title">Before & <span>After Repair</span></h2>
          <p className="section-subtitle">See the difference our expert service makes — drag the slider to compare</p>
        </div>

        <div className="ba-tabs">
          {slides.map((s, i) => (
            <button
              key={i}
              className={`ba-tab ${active === i ? 'active' : ''}`}
              onClick={() => { setActive(i); setSliderPos(50); }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <motion.div
          className="ba-wrapper"
          key={active}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          onMouseMove={handleMouseMove}
          onMouseDown={() => setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onTouchMove={handleTouchMove}
        >
          {/* Before (full width) */}
          <div className="ba-before">
            <img src={slides[active].img} alt="Before Repair" />
            <div className="ba-label ba-label-left">
              <span>⚠️ Before</span>
              <small>{slides[active].before}</small>
            </div>
          </div>

          {/* After (clipped) */}
          <div className="ba-after" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
            <img src={slides[active].img} alt="After Repair" style={{ filter: 'saturate(1.2) brightness(1.05)' }} />
            <div className="ba-label ba-label-right">
              <span>✅ After</span>
              <small>{slides[active].after}</small>
            </div>
          </div>

          {/* Slider handle */}
          <div className="ba-handle" style={{ left: `${sliderPos}%` }}>
            <div className="ba-handle-line" />
            <div className="ba-handle-btn">
              <span>◀</span>
              <span>▶</span>
            </div>
            <div className="ba-handle-line" />
          </div>
        </motion.div>

        <p className="ba-hint">← Drag to compare →</p>
      </div>
    </section>
  )
}

export default BeforeAfter
