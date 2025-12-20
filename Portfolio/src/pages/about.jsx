import { useState, useEffect } from "react";
import FallingIcons from './FallingIcons'; // Ensure path is correct
import AOS from 'aos';
import 'aos/dist/aos.css';

// --- Imports for Falling Icons ---
import { FaReact, FaJava, FaGithub, FaFigma } from "react-icons/fa";
import { DiJavascript } from "react-icons/di";
import { SiExpress, SiSpring, SiNetlify, SiBruno, SiFlutter } from "react-icons/si"; // Added Flutter
import { TbBrandCpp, TbBrandReactNative } from "react-icons/tb"; // Added React Native
import { RiVercelFill, RiTailwindCssFill } from "react-icons/ri";

// --- Existing Card Icons ---
const CodeIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> );
const ZapIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> );
const DatabaseIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"></path></svg> );
const GitBranchIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><path d="M18 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M18 6l-12 6"></path></svg> );
const GlobeIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg> );
const HeartIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.84 0-3.41.97-4.5 2.5a5.5 5.5 0 0 0-11 0c0 2.29 1.51 4.04 3 5.5l7 7Z"></path></svg> );
// New Mobile Icon
const SmartphoneIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg> );

const getIcon = (title) => {
  if (title.includes("Fullstack")) return <ZapIcon className="text-indigo-400 mr-2" />;
  if (title.includes("Frontend")) return <CodeIcon className="text-cyan-400 mr-2" />;
  if (title.includes("Backend")) return <DatabaseIcon className="text-red-400 mr-2" />;
  if (title.includes("Mobile")) return <SmartphoneIcon className="text-green-400 mr-2" />; // Added Mobile Color
  if (title.includes("Tools")) return <GitBranchIcon className="text-purple-400 mr-2" />;
  if (title.includes("Languages")) return <GlobeIcon className="text-orange-400 mr-2" />;
  if (title.includes("Hobbies")) return <HeartIcon className="text-pink-400 mr-2" />;
  return <ZapIcon className="text-cyan-400 mr-2" />;
};

const aboutCards = [
  { title: "Fullstack Developer", description: "Building modern, responsive web applications." },
  { title: "Frontend Skills", description: "React, Tailwind CSS, Figma for UI design." },
  { title: "Backend Skills", description: "Node.js, Express, MongoDB, MySQL, Spring Boot." }, // Added Spring Boot
  { title: "Mobile App Developer", description: "React Native, Flutter, Expo for cross-platform apps." }, // New Card
  { title: "Tools & APIs", description: "REST APIs, JWT, Git/GitHub, VS Code." },
  { title: "Languages", description: "C++, Python, learning TypeScript & Docker." },
  { title: "Hobbies", description: "Drawing, running, singing 🎨🏃‍♂️🎤" }
];

const timelineItems = [
  { year: "2024 - Present", title: "B.Tech Student", company: "2nd Year", desc: "Deep diving into Fullstack Development and Algorithms." },
  { year: "Mar 2024", title: "Book Your Space", company: "Personal Project", desc: "Mahal-booking focused web application." },
  { year: "Dec 2024", title: "Care Connect", company: "Personal Project", desc: "Healthcare patient-doctor connection system." },
  { year: "2022 - 2024", title: "High School", company: "Karaikudi Maharishi", desc: "Foundational CS and Mathematics focus." },
];

function About() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); AOS.init({ duration: 1000 }); }, []);

  if (!mounted) return null;

  // 🚀 Updated Icon Array: Added React Native & Flutter
  const techIcons = [
    <FaReact size={40} color="#61DAFB" />,
    <SiExpress size={40} color="#ffffff" />,
    <DiJavascript size={40} color="#F7DF1E" />,
    <SiSpring size={40} color="#6DB33F" />,
    <TbBrandReactNative size={40} color="#61DAFB" />, // New
    <SiFlutter size={40} color="#02569B" />,          // New
    <FaFigma size={40} color="#F24E1E" />,
    <TbBrandCpp size={40} color="#00599C" />,
    <FaJava size={40} color="#007396" />,
    <FaGithub size={40} color="#ffffff" />,
    <RiVercelFill size={40} color="#ffffff" />,
    <SiNetlify size={40} color="#00C7B7" />,
    <RiTailwindCssFill size={40} color="#38B2AC" />,
  ];

  return (
    <section id="about" className="min-h-screen pt-28 pb-20 px-6 relative overflow-hidden bg-black font-['JetBrains_Mono']">
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto"> 
        {/* Title Block */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tighter font-['Orbitron']">
            CAPABILITIES<span className="text-indigo-500">_REPORT</span>
          </h2>
          <p className="text-sm uppercase tracking-[0.4em] text-indigo-400 font-bold">
            System Analysis // Experience Timeline // Skill Matrix
          </p>
        </div>
        
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* 🚀 LEFT: FALLING ICONS INTERFACE */}
          <div className="lg:col-span-5 h-[400px] relative bg-gray-900/20 border border-white/5 rounded-3xl backdrop-blur-sm overflow-hidden group shadow-inner" data-aos="fade-right">
             
             {/* HUD Brackets */}
             <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-indigo-500/50"></div>
             <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-indigo-500/50"></div>
             
             <div className="absolute top-4 right-6 text-[8px] font-mono text-indigo-500/40 tracking-widest uppercase animate-pulse">
                Physics_Sim: Active
             </div>
             
             {/* The Falling Icons Component */}
             <FallingIcons
                icons={techIcons}
                trigger="auto"
                gravity={0.5} 
                mouseConstraintStiffness={0.2}
              />
          </div>
          
          {/* RIGHT: About Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutCards.map((card, index) => (
              <div
                key={index}
                // Updated className to span full width if it's the last card (Hobbies)
                className={`group relative bg-gray-900/40 border border-white/10 p-6 rounded-2xl transition-all duration-500 hover:border-indigo-500/50 hover:bg-gray-800/40 ${index === aboutCards.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-indigo-500 group-hover:w-full transition-all duration-500"></div>
                <h3 className="text-lg font-bold text-indigo-400 mb-3 flex items-center font-['Orbitron'] tracking-widest">
                  {getIcon(card.title)}
                  {card.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Timeline Section */}
        <div className="mt-32">
          <h3 className="text-2xl font-black text-center text-white mb-16 tracking-[0.5em] font-['Orbitron'] uppercase">
             Transmission_Log
          </h3>
          
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-indigo-500/20 hidden md:block"></div>
            {timelineItems.map((item, idx) => (
              <div key={idx} className={`mb-12 flex ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} justify-center w-full relative`}>
                <div className="md:w-[45%] w-full">
                  <div className="p-8 rounded-2xl bg-gray-900/30 border border-indigo-500/10 hover:border-indigo-500/40 transition-all duration-500">
                    <p className="text-[10px] font-bold text-indigo-500 mb-2 uppercase tracking-[0.3em] font-mono">{item.year}</p>
                    <h4 className="text-xl font-bold text-white mb-1 font-['Orbitron']">{item.title}</h4>
                    <p className="text-xs text-indigo-300/70 mb-4 uppercase tracking-wider">{item.company}</p>
                    <p className="text-gray-400 text-sm leading-relaxed italic border-l border-indigo-500/20 pl-4">{item.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-10 w-3 h-3 bg-indigo-600 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.8)]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;