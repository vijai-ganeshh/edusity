import React from 'react'
import './Program.css'
import program1 from '../../assets/program-1-asg.png'
import program2 from '../../assets/program-2-asda.png'
import program3 from '../../assets/program-3-C0g4YULi.png'
import hoverLogo1 from '../../assets/program-1-img-hover-logo.png'
import hoverLogo2 from '../../assets/program-2-img-hover-logo.png'
import hoverLogo3 from '../../assets/program-3-img-hover-logo.png'

const Program = () => {
  return (
    <div className='program-section' id='program'>
      <div className='program-header'>
        <h2 className='program-title'>Our Program</h2>
        <h2 className='program-subtitle'>What we Offer</h2>
      </div>
      <div className='program-cards'>
        <div className='card'>
          <img src={program1} alt="Program 1" className='card-img' />
          <div className='card-overlay'>
            <div className='overlay-content'>
              <img src={hoverLogo1} alt="Program 1 Icon" className='hover-logo' />
              <p className='hover-text'>Graduation Degree</p>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={program2} alt="Program 2" className='card-img' />
          <div className='card-overlay'>
            <div className='overlay-content'>
              <img src={hoverLogo2} alt="Program 2 Icon" className='hover-logo' />
              <p className='hover-text'>Master Degree</p>
            </div>
          </div>
        </div>
        <div className='card'>
          <img src={program3} alt="Program 3" className='card-img' />
          <div className='card-overlay'>
            <div className='overlay-content'>
              <img src={hoverLogo3} alt="Program 3 Icon" className='hover-logo' />
              <p className='hover-text'>Post Graduation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Program