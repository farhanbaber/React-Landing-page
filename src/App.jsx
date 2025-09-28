import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './assets/components/Nav.jsx'
import Hero from './assets/components/Hero.jsx'
import Features from './assets/components/Features.jsx'
import About from './About.jsx'
import Service from './Service.jsx'
import Gallery from './Gallery.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav /> 
    <Hero />
    <Features />
    <About />
    <Service/>
    < Gallery/>
    
    </>
  )
}

export default App
