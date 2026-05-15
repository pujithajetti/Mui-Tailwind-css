import React from 'react';
import Hero from '../components/Hero/Hero';
import MainCard from '../components/Cards/MainCard';
import About from '../components/About/About';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import Team from '../components/Team/Team';
import Testimonal from '../components/Testimonals/Testimonal';
import Services from '../components/Services/Services';
import Technology from '../components/Technology/Technology';



const LandingPage = () => {
  return (
    <div>
      <Hero/>
      <MainCard/>
      <About/>
      <Services/>
      <Technology/>
      <Team/>
      <Testimonal/>
      <Contact/>
      <Footer/>
      
    </div>
  );
}

export default LandingPage;
