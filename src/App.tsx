import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Catalog />
      <Gallery />
      <About />
      <Contact />
    </div>
  )
}

export default App 