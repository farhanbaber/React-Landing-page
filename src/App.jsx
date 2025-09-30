import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './assets/components/Nav.jsx'
import Hero from './assets/components/Hero.jsx'
import Features from './assets/components/Features.jsx'
import About from './assets/components/About.jsx'
import Service from './assets/components/Service.jsx'
import Gallery from './assets/components/Gallery.jsx'
import Clients from './assets/components/Clients.jsx'
import Team from './assets/components/Team.jsx'
import Footer from './assets/components/Footer.jsx'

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
    <Clients/>
    <Team/>
    <Footer/>



    </>
  )
}

export default App
