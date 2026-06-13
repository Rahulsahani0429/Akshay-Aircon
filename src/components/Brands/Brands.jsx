import React from 'react'
import './Brands.css'

const brands = [
  'Samsung', 'LG', 'Whirlpool', 'Voltas', 'Daikin',
  'Godrej', 'Panasonic', 'Haier', 'Hitachi', 'Blue Star',
  'Carrier', 'IFB', 'Lloyd',
  // Duplicate for seamless loop
  'Samsung', 'LG', 'Whirlpool', 'Voltas', 'Daikin',
  'Godrej', 'Panasonic', 'Haier', 'Hitachi', 'Blue Star',
  'Carrier', 'IFB', 'Lloyd',
]

const brandColors = {
  Samsung: '#1428A0', LG: '#A50034', Whirlpool: '#00358E', Voltas: '#E31837',
  Daikin: '#005CB9', Godrej: '#003082', Panasonic: '#003087', Haier: '#003087',
  Hitachi: '#E31837', 'Blue Star': '#003087', Carrier: '#003087', IFB: '#003087', Lloyd: '#E31837',
}

const brandEmojis = {
  Samsung: '📱', LG: '📺', Whirlpool: '🌀', Voltas: '❄️', Daikin: '🌬️',
  Godrej: '🏠', Panasonic: '⚡', Haier: '🧊', Hitachi: '🔵', 'Blue Star': '⭐',
  Carrier: '🌡️', IFB: '🫧', Lloyd: '🌡️',
}

const Brands = () => {
  return (
    <section className="brands" id="brands">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">🏷️ We Service</span>
          <h2 className="section-title">Brands We <span>Service</span></h2>
          <p className="section-subtitle">Authorized service for all major home appliance brands</p>
        </div>
      </div>

      <div className="brands-carousel-wrap">
        <div className="brands-mask" />
        <div className="brands-track">
          {brands.map((brand, i) => (
            <div key={i} className="brand-card">
              <div className="brand-icon" style={{ color: brandColors[brand] || '#003087' }}>
                {brandEmojis[brand] || '🔧'}
              </div>
              <span className="brand-name" style={{ color: brandColors[brand] || '#003087' }}>
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Brands
