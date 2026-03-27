import React from "react";
import { User } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-6 border-b pb-4 border-slate-200">
        <User className="text-blue-600" size={32} />
        <h2 className="text-3xl font-bold text-slate-900">About Me</h2>
      </div>
      <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300">
        <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
          <p>
            I am a Full Stack Developer currently working as a Junior Software
            Engineer, building ERP systems used in real-world business
            workflows. My work focuses on backend development, API design, and
            handling data-driven systems.
          </p>

          <p>
            I have experience with Node.js, MongoDB, and React.js, and I enjoy
            designing scalable systems, structuring clean APIs, and solving
            problems related to performance and data flow.
          </p>
          <p>
            I am curious, growth-focused, and enjoy turning ideas into working
            systems while continuously improving my backend and system design
            skills.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
