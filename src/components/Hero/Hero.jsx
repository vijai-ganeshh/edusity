import React from 'react'
import './Hero.css'
import arrow from "../../assets/arrow.png";

const Hero = () => {
  return (
    <div className='hero' id='hero'>
      <div className='hero-content'>
        <h2>We Ensure better Education</h2>
        <h2>for a better world</h2>
        <p>Our cutting-edge curriculum is designed to empower students with the knowledge,</p>
        <p>skills, and experiences needed to excel in the dynamic field of education</p>
        <button className='button'>Explore More <img src={arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero