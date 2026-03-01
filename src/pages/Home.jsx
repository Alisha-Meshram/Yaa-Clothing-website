import React from 'react'
import Hero from "../Home/Hero"
import About from "../Home/About"
import Product from "../Home/Product"

import MyNavbar from '../components/MyNavbar'
import Footer from '../components/Footer'
import StyleSection from '../Home/StyleSection'
import Features from '../Home/Features'

const Home = () => {
  return (
    <div>
    <MyNavbar />
    <section id='home'>
    <Hero />
    </section>
    <section id='about'> <About /></section>
    
    <section id='product'>  <Product /></section>
   
     <StyleSection />
     <Features />
     <Footer />
    </div>
  )
}

export default Home
