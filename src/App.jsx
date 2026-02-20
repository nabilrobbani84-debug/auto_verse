import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import CarGrid from './components/CarGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen text-white selection:bg-neon-green selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CarGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
