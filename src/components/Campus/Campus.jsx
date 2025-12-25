import React from 'react'
import './Campus.css'
import campus1 from '../../assets/campus-1.png'
import campus2 from '../../assets/campus-2.png'
import campus3 from '../../assets/campus-3.png'
import program1 from '../../assets/program-1-asg.png'
import arrow from '../../assets/arrow.png'

const Campus = () => {
  return (
    <div className='campus-section' id='campus'>
      <div className='campus-header'>
        <h2 className='campus-title'>Gallery</h2>
        <h2 className='campus-subtitle'>Campus Photos</h2>
      </div>
      <div className='campus-gallery'>
        <div className='gallery-item'>
          <img src={campus1} alt="Campus 1" />
        </div>
        <div className='gallery-item'>
          <img src={campus2} alt="Campus 2" />
        </div>
        <div className='gallery-item'>
          <img src={campus3} alt="Campus 3" />
        </div>
        <div className='gallery-item'>
          <img src={program1} alt="Campus 4" />
        </div>
      </div>
      <button className='campus-btn'>
        See more here <img src={arrow} alt="arrow" className='btn-arrow' />
      </button>
    </div>
  )
}

export default Campus