import React from 'react';
import { ExternalLink, Layers, Target, AlertCircle, Terminal } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "MoneyPrism",
    type: "Price Comparison Platform",
    description: "Built price comparison platform with real-time scraping.",
    features: ["Puppeteer scraping", "cron jobs", "alerts", "APIs"],
    impact: "Automated price tracking and reduced manual monitoring effort.",
    challenge: "Handling dynamic scraping and scheduling reliable cron jobs.",
    techStack: ["Node.js", "Express", "MongoDB", "React", "Puppeteer"],
    github: "https://github.com/ravii333/Money-Prism",
    live: null
  },
  {
    title: "ArcShelf",
    type: "Exam Paper Platform",
    description: "Built exam paper platform with secure access.",
    features: ["JWT auth", "file upload (Multer + Cloudinary)", "PDF proxy"],
    impact: "Enabled structured and secure access to academic resources.",
    challenge: "Handling file security and CORS restrictions.",
    techStack: ["Node.js", "Express", "MongoDB", "React", "Cloudinary"],
    github: "https://github.com/ravii333/Arcshelf",
    live: "https://arcshelf.vercel.app/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-8 border-b pb-4 border-slate-200">
        <Terminal className="text-blue-600" size={32} />
        <h2 className="text-3xl font-bold text-slate-900">Featured Projects</h2>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.title} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] hover:border-blue-200 transition-all duration-300 group flex flex-col h-full">
            <div className="p-6 md:p-8 flex flex-col h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full opacity-50 -z-10 group-hover:scale-110 transition-transform"></div>

              <div className="mb-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 mb-3">
                  <Layers size={16} />
                  <span>{project.type}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 transition-colors mb-2">{project.title}</h3>
                <p className="text-slate-700 leading-relaxed text-sm md:text-base font-medium">{project.description}</p>
              </div>

              <div className="mb-6 space-y-4 flex-grow">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2 mb-2 text-slate-800 font-semibold text-sm">
                    <Target size={16} className="text-green-500" />
                    <span>Impact</span>
                  </div>
                  <p className="text-sm text-slate-600">{project.impact}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2 mb-2 text-slate-800 font-semibold text-sm">
                    <AlertCircle size={16} className="text-amber-500" />
                    <span>Challenge</span>
                  </div>
                  <p className="text-sm text-slate-600">{project.challenge}</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Key Features</div>
                <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                  {project.features.join(' • ')}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-md shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 mt-auto pt-5 border-t border-slate-100">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">
                    <FaGithub size={18} /> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
