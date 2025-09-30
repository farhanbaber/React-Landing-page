import React from 'react'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="mainfoter">
        <div className="under-fot-one">
            <h1>GET IN TOUCH</h1>
            <p>Please fill out the form below to send us an email and we will get back to you as soon as possible.</p>
            <input type="text" placeholder='Enter Your Name'/> <input type="text" placeholder='Enter Your Email'/><br />
            <textarea name="" id="" placeholder='Text Area'></textarea><br />
            <button>SEND MESSAGE</button>
        </div>
        <div className="under-fot-two">
            <h3>Contact Info +189256811</h3><br />
            <p>Address Gulbahar No 4</p>
            <p>Email farhanbaber965@gmail.com</p>

        </div>
      </div>
    
    </div>
    
  )
}

export default Footer
6