import React from 'react';
import { FaJava, FaPython, FaNodeJs, FaReact, FaDatabase, FaServer, FaGithub, FaCogs } from 'react-icons/fa';
import { SiJavascript, SiC, SiCplusplus, SiExpress, SiTailwindcss, SiMui, SiMongodb, SiMysql, SiPostman } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Code2, Globe, Database, Cpu, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 size={24} className="text-blue-600" />,
    skills: [
      { name: "Java", icon: <FaJava className="text-orange-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "Python", icon: <FaPython className="text-blue-500" /> },
      { name: "C", icon: <SiC className="text-blue-600" /> },
      { name: "C++", icon: <SiCplusplus className="text-blue-700" /> }
    ]
  },
  {
    title: "Backend",
    icon: <FaServer size={22} className="text-blue-600" />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
      { name: "Express.js", icon: <SiExpress className="text-slate-700" /> },
      { name: "REST APIs", icon: <Globe className="text-blue-400" size={16} /> }
    ]
  },
  {
    title: "Frontend UI",
    icon: <Globe size={24} className="text-blue-600" />,
    skills: [
      { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
      { name: "Material UI", icon: <SiMui className="text-blue-500" /> }
    ]
  },
  {
    title: "Database",
    icon: <Database size={24} className="text-blue-600" />,
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-500" /> }
    ]
  },
  {
    title: "Concepts",
    icon: <Cpu size={24} className="text-blue-600" />,
    skills: [
      { name: "API Design", icon: <Globe className="text-blue-500" size={16} /> },
      { name: "System Design Basics", icon: <FaCogs className="text-slate-500" /> },
      { name: "Database Design", icon: <FaDatabase className="text-slate-600" /> }
    ]
  },
  {
    title: "Tools & Version Control",
    icon: <Wrench size={24} className="text-blue-600" />,
    skills: [
      { name: "Git / GitHub", icon: <FaGithub className="text-slate-800" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "VS Code", icon: <VscVscode className="text-blue-500" /> }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-8 border-b pb-4 border-slate-200">
        <Code2 className="text-blue-600" size={32} />
        <h2 className="text-3xl font-bold text-slate-900">Skills & Technologies</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div key={category.title} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md hover:scale-[1.02] transition-all duration-300 group">
            <h3 className="font-semibold text-lg text-slate-900 mb-5 flex items-center gap-3 group-hover:text-blue-600 transition-colors">
              {category.icon}
              {category.title}
            </h3>
            <ul className="space-y-4">
              {category.skills.map(skill => (
                <li key={skill.name} className="flex items-center text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100 hover:border-blue-100 transition-colors">
                  <span className="flex items-center justify-center w-6 h-6 mr-3 text-lg">
                    {skill.icon}
                  </span>
                  <span className="font-medium text-sm">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
