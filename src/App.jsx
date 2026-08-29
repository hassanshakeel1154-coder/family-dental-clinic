import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Doctors from './components/Doctors';
import Services from './components/Services';
import Aesthetics from './components/Aesthetics';
import BeforeAfter from './components/BeforeAfter';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Timings from './components/Timings';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppBubble from './components/WhatsAppBubble';

function App() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Doctors />
        <Services />
        <Aesthetics />
        <BeforeAfter />
        <Gallery />
        <Reviews />
        <FAQ />
        <Timings />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}

export default App;
