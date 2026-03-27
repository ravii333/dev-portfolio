import React from 'react';
import { Server, Settings, Layers, Briefcase } from 'lucide-react';

const WhatIDo = () => {
  return (
    <section id="what-i-do" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-8 border-b pb-4 border-slate-200">
        <Briefcase className="text-blue-600" size={32} />
        <h2 className="text-3xl font-bold text-slate-900">What I Do</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:scale-[1.02] hover:border-blue-200 transition-all duration-300">
          <Server className="text-blue-600 mb-4" size={32} />
          <h3 className="text-xl font-bold text-slate-900 mb-3">Backend Systems</h3>
          <p className="text-slate-600 leading-relaxed">Designing scalable APIs and data-driven backend systems.</p>
        </div>
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:scale-[1.02] hover:border-blue-200 transition-all duration-300">
          <Settings className="text-blue-600 mb-4" size={32} />
          <h3 className="text-xl font-bold text-slate-900 mb-3">Data & Automation</h3>
          <p className="text-slate-600 leading-relaxed">Working with scraping, cron jobs, and backend pipelines.</p>
        </div>
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:scale-[1.02] hover:border-blue-200 transition-all duration-300">
          <Layers className="text-blue-600 mb-4" size={32} />
          <h3 className="text-xl font-bold text-slate-900 mb-3">ERP Systems</h3>
          <p className="text-slate-600 leading-relaxed">Building real-world business workflows and dashboards.</p>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
