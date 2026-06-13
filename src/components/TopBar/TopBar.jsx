import React from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaStar, FaCheckCircle, FaShieldAlt } from 'react-icons/fa'
import './TopBar.css'

const marqueeItems = [
  { icon: <FaStar className="star" />, text: 'Same Day Service Guaranteed' },
  { icon: <FaCheckCircle className="star" />, text: 'Genuine Spare Parts Only' },
  { icon: <FaShieldAlt className="star" />, text: 'Best Price Guarantee' },
  { icon: <FaStar className="star" />, text: '5000+ Happy Customers Served' },
  { icon: <FaCheckCircle className="star" />, text: 'Certified Expert Technicians' },
  { icon: <FaShieldAlt className="star" />, text: '24/7 Emergency Support Available' },
  { icon: <FaStar className="star" />, text: 'Same Day Service Guaranteed' },
  { icon: <FaCheckCircle className="star" />, text: 'Genuine Spare Parts Only' },
  { icon: <FaShieldAlt className="star" />, text: 'Best Price Guarantee' },
  { icon: <FaStar className="star" />, text: '5000+ Happy Customers Served' },
  { icon: <FaCheckCircle className="star" />, text: 'Certified Expert Technicians' },
  { icon: <FaShieldAlt className="star" />, text: '24/7 Emergency Support Available' },
]

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-inner">
          <div className="topbar-contact">
            <a href="tel:+917056286942">
              <FaPhone className="icon" />
              +91 7056286942
            </a>
            <a href="mailto:support@akshayaircon.com">
              <FaEnvelope className="icon" />
              support@akshayaircon.com
            </a>
          </div>

          <div className="topbar-marquee-wrap">
            <div className="topbar-marquee">
              {marqueeItems.map((item, i) => (
                <span key={i} className="topbar-marquee-item">
                  {item.icon}
                  {item.text}
                  <span className="topbar-marquee-dot">•</span>
                </span>
              ))}
            </div>
          </div>

          <div className="topbar-location">
            <FaMapMarkerAlt className="icon" />
            Mairwa - Drauli Road, Done
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
