import React from 'react'

const Features = () => {
  return (
    <div className='features'>
        <h2 className='h-two'>FEATURES</h2>
        <div className="cards-sec">
          <div className="cardOne">
            <div className="icon"><i class="fa-solid fa-message" id='emoji'></i></div>
                        <h3 className='h-three'>Message</h3>
                        <p className='para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>

          </div>
          <div className="cardOne">
                        <div className="icon"><i class="fa-solid fa-triangle-exclamation" id='emoji'></i></div>
   <h3 className='h-three'>Alert</h3>
                        <p className='para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>

          </div>
          <div className="cardOne">
                        <div className="icon"><i class="fa-solid fa-person-military-to-person" id='emoji'></i></div>
   <h3 className='h-three'>Community</h3>
                        <p className='para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
          </div>
          <div className="cardOne">
                        <div className="icon"><i class="fa-solid fa-wand-magic-sparkles" id='emoji'></i></div>
   <h3 className='h-three'>Ai Agent</h3>
                        <p className='para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
          </div>
        </div>

      
    </div>
  )
}

export default Features
