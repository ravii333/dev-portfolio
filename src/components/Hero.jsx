import React from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';
import profileImage from '../assets/ravi.jpg';

const Hero = () => {
  return (
    <section id="hero" className="pt-10 pb-20 fade-in">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
        <div className="flex-1 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Ravi Kumar</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-700 font-bold mb-6">
            Full Stack Developer
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-4 leading-relaxed mx-auto md:mx-0">
            Building scalable web applications, Systems, APIs, and automation pipelines that power real-world applications.
          </p>
          <p className="text-sm md:text-base text-blue-700 font-semibold bg-blue-50 border border-blue-100 px-4 py-2 rounded-lg inline-block mb-10 mx-auto md:mx-0 shadow-sm">
            Currently working on ERP systems and backend architectures at OplanD Technologies.
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 hover:scale-[1.02] transition-all shadow-md shadow-blue-600/20">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-medium rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] transition-all shadow-sm">
              <Download size={18} />
              Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-medium rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] transition-all shadow-sm">
              <Mail size={18} />
              Contact
            </a>
          </div>
        </div>

        <div className="flex-shrink-0 relative group">
          <div className="w-56 h-56 md:w-80 md:h-80 relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 hover:shadow-blue-900/20 hover:-translate-y-2 transition-all duration-300 border-4 border-white bg-white">
            <img 
              src={profileImage} 
              alt="Ravi Kumar" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          {/* Decorative background shape */}
          <div className="absolute -bottom-4 -right-4 w-56 h-56 md:w-80 md:h-80 bg-blue-100 rounded-2xl -z-10 group-hover:bg-blue-200 transition-colors duration-300"></div>
          {/* Subtle dots or secondary accent */}
          <div className="absolute top-1/2 -left-8 w-24 h-24 bg-blue-50 rounded-full mix-blend-multiply opacity-50 -z-10 blur-xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
