import React from 'react'
import Navbar from '../homePage/components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import Mission from './components/Mission'
import Footer from '../homePage/components/Footer'

const About = () => {
  return (
    <div>
        <Navbar />
        <Hero />
        <WhatWeDo />
        <Mission />
        <Footer />
    </div>
  )
}

export default About