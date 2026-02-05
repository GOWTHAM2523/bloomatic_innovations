import React from 'react';
import Hero from '../Sections/Hero';
import Features from '../Sections/Features';
import About from '../Sections/About';
import Innovation from '../Sections/Innovation';
import Contact from '../Sections/Contact';
import WhatsAppFloatingButton from '../UI/WhatsAppFloatingButton';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <Features />
      <About />
      <Innovation />
      <Contact />
      <WhatsAppFloatingButton />
    </div>
  );
};

export default Home;
