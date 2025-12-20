import React from "react";
import { FaHtml5, FaCss3Alt, FaNodeJs, FaReact, FaGithub, FaFigma, FaJava, FaPython } from "react-icons/fa";
import { DiJavascript } from "react-icons/di";
import { RiTailwindCssFill, RiVercelFill } from "react-icons/ri";
import { SiMongodb, SiNetlify, SiRender, SiBruno, SiExpress, SiSpring } from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";

// --- Icon Components (unchanged) ---
const HtmlIcon = ({ color, size = "40" }) => <FaHtml5 size={size} color={color} />;
const CssIcon = ({ color, size = "40" }) => <FaCss3Alt size={size} color={color} />;
const JsIcon = ({ color, size = "40" }) => <DiJavascript size={size} color={color} />;
const ReactIcon = ({ color, size = "40" }) => <FaReact size={size} color={color} />;
const TailwindIcon = ({ color, size = "40" }) => <RiTailwindCssFill size={size} color={color} />;
const NodeJsIcon = ({ color, size = "40" }) => <FaNodeJs size={size} color={color} />;
const MongoDbIcon = ({ color, size = "40" }) => <SiMongodb size={size} color={color} />;
const VercelIcon = ({ color, size = "40" }) => <RiVercelFill size={size} color={color} />;
const NetlifyIcon = ({ color, size = "40" }) => <SiNetlify size={size} color={color} />;
const RenderIcon = ({ color, size = "40" }) => <SiRender size={size} color={color} />;
const GithubIcon = ({ color, size = "40" }) => <FaGithub size={size} color={color} />;
const FigmaIcon = ({ color, size = "40" }) => <FaFigma size={size} color={color} />;
const BrunoIcon = ({ color, size = "40" }) => <SiBruno size={size} color={color} />;
const ExpressIcon = ({ color, size = "40" }) => <SiExpress size={size} color={color} />;
const CppIcon = ({ color, size = "40" }) => <TbBrandCpp size={size} color={color} />;
const PythonIcon = ({ color, size = "40" }) => <FaPython size={size} color={color} />;
const JavaIcon = ({ color, size = "40" }) => <FaJava size={size} color={color} />;
const SpringIcon = ({ color, size = "40" }) => <SiSpring size={size} color={color} />;

// --- Enhanced Skill Badge (Cyber-UI Style) ---
const SkillBadge = ({ skill }) => {
  const Icon = skill.IconComponent;
  return (
    <div className="group relative p-6 rounded-2xl bg-gray-900/40 border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:-translate-y-1 overflow-hidden flex flex-col items-center justify-center gap-4 cursor-crosshair">
      
      {/* 🚀 HUD Corner Brackets (Appear on Hover) */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-transparent group-hover:border-cyan-500 transition-all duration-300"></div>
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-transparent group-hover:border-cyan-500 transition-all duration-300"></div>
      
      {/* Icon Container with Glass Effect */}
      <div className="relative z-10 p-3 rounded-full bg-white/5 ring-1 ring-white/10 group-hover:bg-white/10 group-hover:ring-cyan-500/30 transition-all duration-300">
        <Icon size={44} color={skill.svgColor} />
      </div>
      
      {/* Text Info */}
      <div className="text-center z-10">
        <h3 className="text-gray-200 font-bold tracking-wider text-sm font-['Orbitron'] group-hover:text-white transition-colors">
          {skill.name}
        </h3>
        <p className="text-cyan-500/60 text-[10px] uppercase tracking-[0.2em] font-['JetBrains_Mono'] mt-1 font-semibold group-hover:text-cyan-400">
          {skill.category}
        </p>
      </div>

      {/* Subtle Background Gradient on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
};

// --- Main Component ---
export function Skills() {
  const skillsData = [
    { name: "HTML", category: "Frontend", svgColor: "#E34F26", IconComponent: HtmlIcon },
    { name: "CSS", category: "Frontend", svgColor: "#1572B6", IconComponent: CssIcon },
    { name: "JavaScript", category: "Frontend", svgColor: "#F7DF1E", IconComponent: JsIcon },
    { name: "React", category: "Frontend", svgColor: "#61DAFB", IconComponent: ReactIcon },
    { name: "Tailwind", category: "Styling", svgColor: "#38B2AC", IconComponent: TailwindIcon },
    { name: "Node.js", category: "Backend", svgColor: "#339933", IconComponent: NodeJsIcon },
    { name: "Express", category: "Backend", svgColor: "#ffffff", IconComponent: ExpressIcon },
    { name: "MongoDB", category: "Database", svgColor: "#47A248", IconComponent: MongoDbIcon },
    { name: "Python", category: "Language", svgColor: "#3776AB", IconComponent: PythonIcon },
    { name: "Java", category: "Language", svgColor: "#007396", IconComponent: JavaIcon },
    { name: "Spring Boot", category: "Framework", svgColor: "#6DB33F", IconComponent: SpringIcon },
    { name: "C++", category: "Language", svgColor: "#00599C", IconComponent: CppIcon },
    { name: "Vercel", category: "Deployment", svgColor: "#ffffff", IconComponent: VercelIcon },
    { name: "Netlify", category: "Deployment", svgColor: "#00C7B7", IconComponent: NetlifyIcon },
    { name: "Render", category: "Deployment", svgColor: "#6AA84F", IconComponent: RenderIcon },
    { name: "GitHub", category: "Tools", svgColor: "#ffffff", IconComponent: GithubIcon },
    { name: "Figma", category: "Design", svgColor: "#F24E1E", IconComponent: FigmaIcon },
    { name: "Bruno", category: "Tools", svgColor: "#ef4444", IconComponent: BrunoIcon },
  ];

  return (
    <section id="skills" className="py-28 px-6 bg-black relative overflow-hidden">
      
      {/* 🌌 Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter font-['Orbitron']">
            TECHNICAL<span className="text-cyan-500">_ARSENAL</span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 font-['JetBrains_Mono'] tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Status: Optimized
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {skillsData.map((skill, index) => (
            <SkillBadge key={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;