import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Services from './components/Services/Services'
import Experience from './components/Experience/Experience' 
import MyWork from './components/MyWork/MyProjects'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div >
      <Navbar/>
      <Hero/>
      <div className="simple-line"></div>
      <About/>
      <div className="simple-line"></div>
      <Services/>
      <div className="simple-line"></div>
      <MyWork/>
      <div className="simple-line"></div>
      <Experience/>
      <div className="simple-line"></div>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
