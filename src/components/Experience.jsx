import React from 'react';
import { GraduationCap } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-8 border-b pb-4 border-slate-200">
        <GraduationCap className="text-blue-600" size={32} />
        <h2 className="text-3xl font-bold text-slate-900">Experience</h2>
      </div>
      <div className="relative pl-6 sm:pl-0">
        <div className="hidden sm:block absolute left-6 top-0 bottom-0 w-px bg-slate-200"></div>
        <div className="relative sm:pl-16 py-4">
          <span className="hidden sm:flex absolute left-6 -translate-x-1/2 top-5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white"></span>
          <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 hover:scale-[1.01] transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Junior Software Engineer</h3>
                <div className="text-blue-600 font-medium">OplanD Technologies</div>
              </div>
              <span className="inline-flex items-center px-4 py-1.5 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full whitespace-nowrap w-fit border border-blue-100">
                Current Role
              </span>
            </div>
            <p className="text-slate-700 leading-relaxed mb-6 font-medium">
              Working on ERP systems, building scalable backend modules, REST APIs, and handling complex business workflows.
            </p>
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-100">
              <ul className="space-y-3 text-slate-700 text-sm md:text-base">
                <li className="flex gap-3 items-start">
                  <span className="text-blue-600 mt-1 flex-shrink-0">▸</span>
                  <span>Designed and developed scalable backend operations processing large volumes of enterprise data.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-blue-600 mt-1 flex-shrink-0">▸</span>
                  <span>Optimized database queries to significantly reduce API response times across the platform.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
