import React from 'react';
import { CheckCircle2, Factory } from 'lucide-react';

const productionItems = [
  "ERP workflow systems",
  "Backend APIs for business modules",
  "Data processing and dashboard systems",
  "Automation using cron jobs and scraping"
];

const ProductionWork = () => {
  return (
    <section id="production-work" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-8 border-b pb-4 border-slate-200">
        <Factory className="text-blue-600" size={32} />
        <h2 className="text-3xl font-bold text-slate-900">Production Work</h2>
      </div>
      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          {productionItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 p-4 rounded-lg bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 hover:scale-[1.01] transition-all duration-300">
              <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
              <span className="text-slate-800 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductionWork;
