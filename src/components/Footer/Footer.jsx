import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer-section'>
      <div className='footer-divider'></div>
      <div className='footer-content'>
        <div className='footer-left'>
          <span className='copyright'>©</span>
          <p>2024 Edusity. All rights reserved.</p>
        </div>
        <div className='footer-right'>
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </div>
  )
}

export default Footer