import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIDo from './components/WhatIDo';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ProductionWork from './components/ProductionWork';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900 font-sans text-slate-900">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 space-y-32 py-20 overflow-x-hidden">
        <Hero />
        <WhatIDo />
        <About />
        <Skills />
        <Experience />
        <ProductionWork />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
