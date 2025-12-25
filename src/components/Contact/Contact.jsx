import React from 'react'
import './Contact.css'
import messageIcon from '../../assets/message-icon.png'
import messageLogo from '../../assets/messagelogo.png'
import phoneLogo from '../../assets/phonelogo.png'
import locationLogo from '../../assets/location.png'

const Contact = () => {
  return (
    <div className='contact-section' id='contact'>
      <div className='contact-header'>
        <h2 className='contact-title'>Contact Us</h2>
        <h2 className='contact-subtitle'>Get in Touch</h2>
      </div>

      <div className='contact-container'>
        <div className='contact-left'>
          <div className='message-header'>
            <h2>Send us a message</h2>
            <img src={messageIcon} alt="Message" />
          </div>
          <p className='contact-description'>
            Feel free to reach out through contact form or find our contact 
            information below. Your feedback, questions, and suggestions are 
            important to us as we strive to provide exceptional service to our 
            university community.
          </p>
          
          <div className='contact-info'>
            <div className='info-item'>
              <img src={messageLogo} alt="Email" />
              <span>Contact@GreatStack.dev</span>
            </div>
            <div className='info-item'>
              <img src={phoneLogo} alt="Phone" />
              <span>+1 123-456-7890</span>
            </div>
            <div className='info-item info-location'>
              <img src={locationLogo} alt="Location" />
              <div className='location-text'>
                <span>77 Massachusetts Ave, Cambridge</span>
                <span>MA 02139, United States</span>
              </div>
            </div>
          </div>
        </div>

        <div className='contact-right'>
          <form className='contact-form'>
            <label>Your name</label>
            <input type='text' placeholder='Enter your name' />

            <label>Phone Number</label>
            <input type='tel' placeholder='Enter your mobile number' />

            <label>Your Email</label>
            <input type='email' placeholder='Enter your Email id' />

            <label>Write your messages here</label>
            <textarea placeholder='Enter your message' rows='6'></textarea>

            <button type='submit' className='submit-btn'>Submit now</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact