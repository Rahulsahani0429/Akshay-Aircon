import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import acInstall from '../../assets/gallery_ac_install_1781289688690.png'
import fridgeRepair from '../../assets/gallery_fridge_repair_1781289703167.png'
import washerRepair from '../../assets/gallery_washing_machine_1781289714786.png'
import roService from '../../assets/gallery_ro_service_1781289735506.png'
import tvRepair from '../../assets/gallery_tv_repair_1781289748323.png'
import chimneyService from '../../assets/gallery_chimney_1781289760019.png'
import './WorkGallery.css'

const galleryItems = [
  { src: acInstall, label: 'AC Installation', size: 'large' },
  { src: fridgeRepair, label: 'Fridge Repair', size: 'small' },
  { src: washerRepair, label: 'Washing Machine Repair', size: 'small' },
  { src: roService, label: 'RO Service', size: 'medium' },
  { src: tvRepair, label: 'TV Repair', size: 'medium' },
  { src: chimneyService, label: 'Chimney Service', size: 'large' },
]

const WorkGallery = () => {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">📷 Our Work</span>
          <h2 className="section-title">Work <span>Gallery</span></h2>
          <p className="section-subtitle">Real repair work by our expert technicians across Mairwa and surrounding areas</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              className={`gallery-item gallery-${item.size}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightbox(item)}
            >
              <img src={item.src} alt={item.label} />
              <div className="gallery-overlay">
                <span className="gallery-label">{item.label}</span>
                <span className="gallery-zoom">🔍 View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.src} alt={lightbox.label} />
              <div className="lightbox-label">{lightbox.label}</div>
              <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default WorkGallery
