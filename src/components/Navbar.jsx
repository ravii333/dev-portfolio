import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-50/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold text-2xl tracking-tight text-slate-900">RK<span className="text-blue-600">.</span></a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {links.map(link => (
            <a key={link.label} href={link.href} className="hover:text-blue-600 transition-colors">{link.label}</a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20">Resume</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-200 p-6 flex flex-col gap-4 shadow-xl">
          {links.map(link => (
            <a key={link.label} href={link.href} onClick={() => setIsOpen(false)} className="text-slate-700 hover:text-blue-600 font-medium text-lg border-b border-slate-100 pb-3">{link.label}</a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-block text-center mt-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-sm shadow-blue-600/20" onClick={() => setIsOpen(false)}>Download Resume</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
