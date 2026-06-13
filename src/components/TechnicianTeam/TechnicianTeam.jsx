import React, { useState } from 'react'
import { motion } from 'framer-motion'
import teamLead from '../../assets/team_lead_1781289790831.png'
import teamAC from '../../assets/team_ac_expert_1781289804166.png'
import teamRO from '../../assets/team_ro_expert_1781289839350.png'
import teamTV from '../../assets/team_tv_expert_1781289852881.png'
import './TechnicianTeam.css'

const team = [
  { name: 'Akshay Kumar Sahni', role: 'Lead Technician', exp: '10+ Years', specialty: 'AC & Refrigerator Expert', img: teamLead, skills: ['Split AC', 'Window AC', 'VRF Systems', 'Refrigerators'] },
  { name: 'Rahul Sharma', role: 'AC Expert', exp: '7+ Years', specialty: 'AC Installation & Gas Refilling', img: teamAC, skills: ['AC Installation', 'Gas Refilling', 'AC Repair', 'Commercial AC'] },
  { name: 'Suresh Kumar', role: 'RO & Water Expert', exp: '5+ Years', specialty: 'Water Purifier Specialist', img: teamRO, skills: ['RO Purifiers', 'Water Dispensers', 'Water Heaters', 'Geysers'] },
  { name: 'Manoj Singh', role: 'TV & Electronics Expert', exp: '6+ Years', specialty: 'LED & Smart TV Specialist', img: teamTV, skills: ['LED TV Repair', 'Smart TV Setup', 'PCB Repair', 'Panel Replacement'] },
]

const TechnicianTeam = () => {
  const [flipped, setFlipped] = useState({})

  return (
    <section className="team" id="team">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">👨‍🔧 Our Experts</span>
          <h2 className="section-title">Meet Our <span>Technician Team</span></h2>
          <p className="section-subtitle">Hover over the cards to know more about our expert technicians</p>
        </div>
        <div className="team-grid">
          {team.map((member, i) => (
            <motion.div
              key={i}
              className="team-flip-wrap"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              onHoverStart={() => setFlipped(prev => ({ ...prev, [i]: true }))}
              onHoverEnd={() => setFlipped(prev => ({ ...prev, [i]: false }))}
            >
              <motion.div
                className="team-flip-inner"
                animate={{ rotateY: flipped[i] ? 180 : 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <div className="team-front">
                  <img src={member.img} alt={member.name} className="team-photo" />
                  <div className="team-info">
                    <h3 className="team-name">{member.name}</h3>
                    <span className="team-role">{member.role}</span>
                    <span className="team-exp">{member.exp} Experience</span>
                  </div>
                </div>
                {/* Back */}
                <div className="team-back">
                  <div className="team-back-content">
                    <div className="team-back-emoji">👨‍🔧</div>
                    <h3 className="team-back-name">{member.name}</h3>
                    <p className="team-back-specialty">{member.specialty}</p>
                    <div className="team-skills">
                      {member.skills.map((s, si) => (
                        <span key={si} className="team-skill-tag">{s}</span>
                      ))}
                    </div>
                    <a href="tel:+917056286942" className="team-back-cta">Book with {member.name.split(' ')[0]}</a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechnicianTeam
