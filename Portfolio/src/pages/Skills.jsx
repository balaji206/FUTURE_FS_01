import React from "react";
import { FaHtml5, FaCss3Alt, FaNodeJs, FaReact, FaGithub, FaFigma, FaJava, FaPython } from "react-icons/fa";
import { DiJavascript } from "react-icons/di";
import { RiTailwindCssFill, RiVercelFill } from "react-icons/ri";
import { SiMongodb, SiNetlify, SiRender, SiBruno, SiExpress, SiSpring } from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";

// --- Icon Components ---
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

// --- Skill Badge Component ---
const SkillBadge = ({ skill }) => {
  const Icon = skill.IconComponent;
  return (
    <div
      className={`group relative p-4 rounded-xl border-2 ${skill.class} flex flex-col items-center justify-center space-y-2 transform transition duration-300 hover:scale-[1.05] hover:shadow-lg overflow-hidden min-h-[120px] cursor-default bg-black`}
    >
      {/* Icon Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0 opacity-100">
        <div className="text-4xl">
          <Icon color={skill.svgColor} size="40" />
        </div>
        <div className={`mt-3 w-3 h-3 rounded-full ${skill.iconClass} shadow-md`}></div>
      </div>

      {/* Text Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 opacity-0 group-hover:opacity-100 p-4">
        <p className="text-xl font-bold tracking-wide text-white text-center">{skill.name}</p>
        <p className="text-xs uppercase opacity-70 mt-1">{skill.category}</p>
      </div>
    </div>
  );
};

// --- Skills Component ---
export function Skills() {
  const skillsData = [
    { name: "HTML", category: "Frontend", class: "text-orange-400 border-orange-600", iconClass: "bg-orange-400", svgColor: "#E34F26", IconComponent: HtmlIcon },
    { name: "CSS", category: "Frontend", class: "text-blue-400 border-blue-600", iconClass: "bg-blue-400", svgColor: "#1572B6", IconComponent: CssIcon },
    { name: "JavaScript", category: "Frontend", class: "text-yellow-400 border-yellow-600", iconClass: "bg-yellow-400", svgColor: "#F7DF1E", IconComponent: JsIcon },
    { name: "React", category: "Frontend", class: "text-sky-400 border-sky-600", iconClass: "bg-sky-400", svgColor: "#61DAFB", IconComponent: ReactIcon },
    { name: "Tailwind CSS", category: "Styling", class: "text-cyan-400 border-cyan-600", iconClass: "bg-cyan-400", svgColor: "#38B2AC", IconComponent: TailwindIcon },
    { name: "Node.js", category: "Backend", class: "text-green-400 border-green-600", iconClass: "bg-green-400", svgColor: "#339933", IconComponent: NodeJsIcon },
    { name: "MongoDB", category: "Database", class: "text-emerald-400 border-emerald-600", iconClass: "bg-emerald-400", svgColor: "#47A248", IconComponent: MongoDbIcon },
    { name: "Python", category: "Language", class: "text-blue-500 border-blue-600", iconClass: "bg-blue-500", svgColor: "#3776AB", IconComponent: PythonIcon },
    { name: "Java", category: "Language", class: "text-red-500 border-red-600", iconClass: "bg-red-500", svgColor: "#007396", IconComponent: JavaIcon },
    { name: "Spring Boot", category: "Framework", class: "text-green-500 border-green-600", iconClass: "bg-green-500", svgColor: "#6DB33F", IconComponent: SpringIcon },
    { name: "Vercel", category: "Deployment", class: "text-white border-white/50", iconClass: "bg-white", svgColor: "#ffffff", IconComponent: VercelIcon },
    { name: "Netlify", category: "Deployment", class: "text-teal-400 border-teal-600", iconClass: "bg-teal-400", svgColor: "#00C7B7", IconComponent: NetlifyIcon },
    { name: "Render", category: "Deployment", class: "text-purple-400 border-purple-600", iconClass: "bg-purple-400", svgColor: "#6AA84F", IconComponent: RenderIcon },
    { name: "C++", category: "Language", class: "text-blue-600 border-blue-400", iconClass: "bg-blue-600", svgColor: "#00599C", IconComponent: CppIcon },
    { name: "GitHub", category: "Tools", class: "text-gray-400 border-gray-600", iconClass: "bg-gray-400", svgColor: "#ffffff", IconComponent: GithubIcon, bottom: true },

    // Bottom row skills
    { name: "Figma", category: "Design", class: "text-pink-400 border-pink-600", iconClass: "bg-pink-400", svgColor: "#F24E1E", IconComponent: FigmaIcon, bottom: true },
    { name: "Bruno", category: "Tools", class: "text-red-400 border-red-600", iconClass: "bg-red-400", svgColor: "#ef4444", IconComponent: BrunoIcon, bottom: true },
    { name: "Express", category: "Tools", class: "text-red-400 border-yellow-600", iconClass: "bg-red-400", svgColor: "#ef4444", IconComponent: ExpressIcon, bottom: true },
  ];

  return (
    <div id="skills" className="mt-28 mb-20 bg-black px-4 sm:px-6 lg:px-8">
  <h3 className="text-4xl font-extrabold text-center text-cyan-400 mb-12 tracking-tight">
    CORE SKILLS & TECHNOLOGIES
  </h3>

  {/* Top Skills */}
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-6 mb-6">
    {skillsData
      .filter(skill => !["Figma", "Bruno", "Express"].includes(skill.name))
      .map((skill, idx) => (
        <SkillBadge key={idx} skill={skill} />
      ))}
  </div>

  {/* Bottom Skills Centered */}
  <div className="grid grid-cols-5 gap-6 justify-center">
    <div className="hidden lg:block"></div> {/* empty placeholder */}
    {skillsData
      .filter(skill => ["Figma", "Bruno", "Express"].includes(skill.name))
      .map((skill, idx) => (
        <SkillBadge key={idx} skill={skill} />
      ))}
    <div className="hidden lg:block"></div> {/* empty placeholder */}
  </div>
</div>

  );
}

export default Skills;
