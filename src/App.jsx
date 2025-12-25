import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Program from './components/Program/Program'
import About from './components/About/About'
import Campus from './components/Campus/Campus'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import './App.css'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Program />
      <About />
      <Campus />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App