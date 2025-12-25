import React, { useState } from 'react'
import './Testimonials.css'
import leftArrow from '../../assets/left-arrow-logo.png'
import rightArrow from '../../assets/right-arrow-logo.png'
import user1 from '../../assets/testimonial-img-1.png'
import user2 from '../../assets/testimonial-img-2.png'
import user3 from '../../assets/testimonial-img-3.png'
import user4 from '../../assets/testimonial-img-4.png'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      location: 'Delhi, India',
      image: user1,
      text: 'The educational programs at this university transformed my career. The hands-on learning approach and dedicated mentors helped me develop the skills I needed to excel in my field. I highly recommend this institution to anyone seeking quality education.'
    },
    {
      id: 2,
      name: 'Priya Patel',
      location: 'Mumbai, India',
      image: user2,
      text: 'An incredible learning experience! The curriculum is well-structured and the faculty members are highly experienced. The university provided me with countless opportunities to grow both personally and professionally.'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      location: 'Bangalore, India',
      image: user3,
      text: 'This university exceeded all my expectations. The innovative teaching methods and state-of-the-art facilities created an ideal environment for learning. I am grateful for the education and experiences I received here.'
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      location: 'Hyderabad, India',
      image: user4,
      text: 'Outstanding institution with exceptional programs! The supportive community and comprehensive curriculum prepared me well for my career. The practical knowledge gained here has been invaluable in my professional journey.'
    }
  ]

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 2 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= testimonials.length - 2 ? 0 : prev + 1))
  }

  return (
    <div className='testimonials-section' id='testimonials'>
      <div className='testimonials-header'>
        <h2 className='testimonials-title'>Testimonials</h2>
        <h2 className='testimonials-subtitle'>What Students Say</h2>
      </div>
      
      <div className='testimonials-container'>
        <button className='arrow-btn left-arrow' onClick={handlePrev}>
          <img src={leftArrow} alt="Previous" />
        </button>

        <div className='testimonials-slider'>
          <div 
            className='testimonials-track'
            style={{ transform: `translateX(-${currentIndex * 50}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className='testimonial-card'>
                <div className='card-content'>
                  <div className='card-header'>
                    <img src={testimonial.image} alt={testimonial.name} className='user-img' />
                    <div className='user-info'>
                      <h2 className='user-name'>{testimonial.name}</h2>
                      <h2 className='user-location'>{testimonial.location}</h2>
                    </div>
                  </div>
                  <p className='testimonial-text'>{testimonial.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className='arrow-btn right-arrow' onClick={handleNext}>
          <img src={rightArrow} alt="Next" />
        </button>
      </div>
    </div>
  )
}

export default Testimonials