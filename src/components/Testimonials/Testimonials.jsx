import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { FaStar } from 'react-icons/fa'
import './Testimonials.css'

const testimonials = [
  { name: 'Ravi Kumar', location: 'Mairwa', rating: 5, review: 'Excellent service! My AC was not cooling at all. Akshay Aircon technician came within 2 hours and fixed it perfectly. Very professional and reasonable pricing.', initials: 'RK' },
  { name: 'Priya Singh', location: 'Siwan', rating: 5, review: 'My refrigerator stopped working suddenly. Called Akshay Aircon and within 3 hours it was back to normal. Genuine parts used, very satisfied with the service!', initials: 'PS' },
  { name: 'Amit Sharma', location: 'Gopalganj', rating: 5, review: 'Got my washing machine repaired. The technician was very knowledgeable and explained everything clearly. 30-day warranty gives extra peace of mind.', initials: 'AS' },
  { name: 'Sunita Devi', location: 'Bettiah', rating: 5, review: 'Best AC service in the area! They do annual maintenance contract which is very cost effective. My 5 ACs are all serviced by them. Highly recommend!', initials: 'SD' },
  { name: 'Rajesh Verma', location: 'Gorakhpur', rating: 5, review: 'Same day service really works! Called at 10am and the technician was at my home by 1pm. Fixed my RO water purifier in just 45 minutes. Great work!', initials: 'RV' },
  { name: 'Meena Gupta', location: 'Mairwa', rating: 5, review: 'My LED TV screen had issues. Akshay Aircon fixed it at a very affordable price. The technician was courteous and the work was neat. Will definitely call again!', initials: 'MG' },
]

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-bg" />
      <div className="container">
        <div className="section-header">
          <span className="section-badge" style={{ color: 'rgba(255,255,255,0.8)', borderColor: 'rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)' }}>
            ⭐ Reviews
          </span>
          <h2 className="section-title" style={{ color: 'white' }}>What Our <span style={{ color: 'var(--gold)' }}>Customers Say</span></h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Real reviews from real customers across Mairwa, Siwan, Gopalganj & beyond
          </p>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="testimonials-swiper"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="testi-card">
                <div className="testi-quote">"</div>
                <div className="testi-stars">
                  {Array(t.rating).fill(0).map((_, si) => (
                    <FaStar key={si} color="var(--gold)" size={14} />
                  ))}
                </div>
                <p className="testi-review">{t.review}</p>
                <div className="testi-footer">
                  <div className="testi-avatar">{t.initials}</div>
                  <div className="testi-info">
                    <span className="testi-name">{t.name}</span>
                    <span className="testi-location">📍 {t.location}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials
