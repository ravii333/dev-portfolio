import React from 'react';
import { Mail, ExternalLink, FileText, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-200 pt-16 pb-12">
      <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Let's Connect</h2>
          <p className="text-blue-600 leading-relaxed mb-6 font-semibold text-lg bg-blue-50 px-4 py-2 rounded-lg inline-block">
            Open to backend/full-stack opportunities.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            Whether you have a question about backend architecture, API design, or just want to say hi, I'll try my best to get back to you!
          </p>
          <a href="mailto:vira.kumar069@gmail.com" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 hover:scale-[1.02] transition-all font-semibold shadow-md shadow-blue-600/20">
            Say Hello <ExternalLink size={18} />
          </a>
        </div>

        <div className="flex flex-col gap-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all hover:scale-[1.01]">
            <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2 text-lg">
              <FileText className="text-blue-600" size={24} /> Resume & CV
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Download my full resume to see my detailed work experience and education.
            </p>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 bg-slate-50 text-slate-800 font-semibold rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors">
              <Download size={18} /> Download PDF
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wider">Social Profiles</h3>
            <div className="flex flex-col gap-2">
              <a href="mailto:vira.kumar069@gmail.com" className="group flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors p-2 -ml-2 rounded-lg hover:bg-blue-50/50">
                <div className="p-2.5 bg-slate-100 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors"><Mail size={20} /></div>
                <span className="font-medium text-sm">vira.kumar069@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/ravi-kumar-dev333/" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors p-2 -ml-2 rounded-lg hover:bg-blue-50/50">
                <div className="p-2.5 bg-slate-100 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors"><FaLinkedin size={20} /></div>
                <span className="font-medium text-sm">LinkedIn</span>
              </a>
              <a href="https://github.com/ravii333" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors p-2 -ml-2 rounded-lg hover:bg-blue-50/50">
                <div className="p-2.5 bg-slate-100 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors"><FaGithub size={20} /></div>
                <span className="font-medium text-sm">GitHub</span>
              </a>
              <a href="https://leetcode.com/u/vira069/" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-slate-600 hover:text-amber-500 transition-colors p-2 -ml-2 rounded-lg hover:bg-amber-50/50">
                <div className="p-2.5 bg-slate-100 rounded-lg group-hover:bg-amber-100 group-hover:text-amber-600 transition-colors font-bold font-mono px-[9px]">{'</>'}</div>
                <span className="font-medium text-sm">LeetCode Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-200 text-center text-sm font-medium text-slate-500 flex flex-col items-center gap-2">
        <p>Built with React & Tailwind CSS</p>
        <p className="text-slate-400">Designed by Ravi Kumar.</p>
      </div>
    </section>
  );
};

export default Contact;
