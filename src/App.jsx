import React from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Coaching from './components/Coaching.jsx'
import PepTalk from './components/PepTalk.jsx'
import Testimonials from './components/Testimonials.jsx'
import MiniCut from './components/MiniCut.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import './index.css'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Coaching />
        <PepTalk />
        <Testimonials />
        <MiniCut />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
