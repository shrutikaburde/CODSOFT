import { useState } from "react";
import { motion } from "motion/react";
import { Code, Layers, Wrench, Sparkles, Cpu } from "lucide-react";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"all" | "languages" | "frameworks" | "tools" | "soft">("all");

  const skillCategories = [
    {
      id: "languages",
      title: "Programming Languages",
      icon: <Code className="w-5 h-5 text-[#22d3ee]" />,
      skills: ["Java", "Python", "C/C++", "JavaScript", "HTML5", "CSS3"],
      color: "from-[#22d3ee]/5 to-transparent hover:border-[#22d3ee]/30",
      accent: "bg-[#22d3ee]/10 text-[#22d3ee] border-[#22d3ee]/30",
    },
    {
      id: "frameworks",
      title: "Frameworks & Tech",
      icon: <Layers className="w-5 h-5 text-[#a855f7]" />,
      skills: ["React.js", "Node.js", "Flutter", "Firebase", "MongoDB"],
      color: "from-[#a855f7]/5 to-transparent hover:border-[#a855f7]/30",
      accent: "bg-[#a855f7]/10 text-[#a855f7] border-[#a855f7]/30",
    },
    {
      id: "tools",
      title: "Developer Tools",
      icon: <Wrench className="w-5 h-5 text-[#22d3ee]" />,
      skills: ["Git", "GitHub", "VS Code", "Android Studio"],
      color: "from-[#22d3ee]/5 to-transparent hover:border-[#22d3ee]/30",
      accent: "bg-[#22d3ee]/10 text-[#22d3ee] border-[#22d3ee]/30",
    },
    {
      id: "soft",
      title: "Soft Skills",
      icon: <Sparkles className="w-5 h-5 text-[#a855f7]" />,
      skills: ["Problem Solving", "Team Collaboration", "Communication", "Time Management"],
      color: "from-[#a855f7]/5 to-transparent hover:border-[#a855f7]/30",
      accent: "bg-[#a855f7]/10 text-[#a855f7] border-[#a855f7]/30",
    },
  ];

  const filteredCategories = activeTab === "all" 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative bg-gradient-to-br from-[#120e2e] via-[#040212] to-[#120e2e] overflow-hidden">
      
      {/* Dynamic graphic accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-[#a855f7]/5 blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/25 text-xs font-black text-[#a855f7] font-mono uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>Tech Stack Specs</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Skill Set</span>
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-[#22d3ee] to-[#a855f7] mx-auto rounded-full mt-5" />
        </div>

        {/* Tab Selector Buttons - Heavy Upper Lettering */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-6 py-3 rounded-xl font-extrabold font-mono text-xs tracking-widest uppercase transition-all duration-300 ${
              activeTab === "all"
                ? "bg-[#22d3ee] text-[#1e1b4b] shadow-lg shadow-[#22d3ee]/20 border border-[#22d3ee]"
                : "bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white"
            }`}
          >
            ALL SKILLS
          </button>
          
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-6 py-3 rounded-xl font-extrabold font-mono text-xs tracking-widest uppercase transition-all duration-300 flex items-center space-x-2 ${
                activeTab === cat.id
                  ? "bg-[#22d3ee] text-[#1e1b4b] shadow-lg shadow-[#22d3ee]/20 border border-[#22d3ee]"
                  : "bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Skills Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredCategories.map((cat, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={cat.id}
              className={`glass bg-gradient-to-br ${cat.color} p-8 rounded-2xl border border-white/10 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center space-x-3.5 mb-6">
                  <div className="p-2.5 bg-[#120e2e] rounded-xl border border-white/10">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-wider text-white">
                    {cat.title}
                  </h3>
                </div>

                {/* Tags Collection */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill}
                      className={`px-4 py-2.5 rounded-xl text-xs font-black font-mono tracking-wider border shadow-sm transition-all duration-300 hover:scale-105 ${cat.accent}`}
                    >
                      {skill.toUpperCase()}
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra micro visual cues */}
              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono tracking-widest uppercase text-slate-500">
                <span>Verified Aptitude</span>
                <span className="text-[#22d3ee] font-extrabold">100% Ready</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
