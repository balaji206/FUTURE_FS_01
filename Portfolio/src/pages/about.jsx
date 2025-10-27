import { useState, useEffect } from "react";
import Animation from "./Animation";
// Animation component is now included directly as a placeholder Lottie player.

// Icons (using inline SVG for self-containment)
const CodeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);
const ZapIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);
const DatabaseIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"></path></svg>
);
const GitBranchIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><path d="M18 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M18 6l-12 6"></path></svg>
);
const GlobeIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
);
const HeartIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.84 0-3.41.97-4.5 2.5a5.5 5.5 0 0 0-11 0c0 2.29 1.51 4.04 3 5.5l7 7Z"></path></svg>
);


const getIcon = (title) => {
  if (title.includes("Fullstack")) return <ZapIcon className="text-sky-400 mr-2" />;
  if (title.includes("Frontend")) return <CodeIcon className="text-green-400 mr-2" />;
  if (title.includes("Backend")) return <DatabaseIcon className="text-red-400 mr-2" />;
  if (title.includes("Tools")) return <GitBranchIcon className="text-purple-400 mr-2" />;
  if (title.includes("Languages")) return <GlobeIcon className="text-orange-400 mr-2" />;
  if (title.includes("Hobbies")) return <HeartIcon className="text-pink-400 mr-2" />;
  return <ZapIcon className="text-cyan-400 mr-2" />;
};


// Original data with slight adjustments for better display
const aboutCards = [
  {
    title: "Fullstack Developer",
    description: "Building modern, responsive web applications."
  },
  {
    title: "Frontend Skills",
    description: "React, Tailwind CSS, Figma for UI design."
  },
  {
    title: "Backend Skills",
    description: "Node.js, Express, MongoDB, MySQL."
  },
  {
    title: "Tools & APIs",
    description: "REST APIs, JWT, Git/GitHub, VS Code."
  },
  {
    title: "Languages",
    description: "C++, Python, learning TypeScript & Docker."
  },
  {
    title: "Hobbies",
    description: "Drawing, running, singing 🎨🏃‍♂️🎤"
  }
];

// Placeholder for the Animation component using dotlottie
const AnimationPlaceholder = () => (
    <div className="w-full max-w-sm h-80 relative">
        {/* Placeholder text/shape for the animation area */}
        <div className="absolute inset-0 flex items-center justify-center border border-sky-400/50 rounded-full p-4">
            <div className="w-full h-full rounded-full bg-sky-900/10 shadow-inner"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-sky-400/70 text-lg font-mono">
             <dotlottie-player
                src="https://lottie.host/8026cc18-8797-4348-8321-4d3750058e5d/4LwU8hFpE4.json"
                autoplay
                loop
                background="transparent"
                speed="1"
                style={{ width: '100%', height: '100%', opacity: 0.8 }}
            ></dotlottie-player>
        </div>
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sky-200/90 text-sm">
           
        </p>
    </div>
);


function About() {
  // Use a state to handle a hover effect for a global glow (Idea 3)
  const [isHovering, setIsHovering] = useState(false);

  // Added temporary logic to prevent hydration errors from environment differences
  // This is a common pattern when including third-party scripts/elements like dotlottie
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section id="about" className="min-h-screen pt-28 px-6 bg-black">
        <div className="relative z-10 max-w-6xl mx-auto text-center text-white">Loading...</div>
      </section>
    );
  }

const timelineItems = [
  { 
    year: "2024 - Present", 
    title: "B.Tech/B.E. Student", 
    company: "2nd Year College", 
    desc: "Deep diving into Fullstack Development, System Design, and competitive programming. Excelling in data structures and algorithm analysis." 
  },
  { 
    year: "Mar 2024", 
    title: "Book Your Space ", 
    company: "Personal Project", 
    desc: "Developed 'Book Your Space', a Mahal-booking focused web application designed to help users easily discover and book wedding halls and event venues. Implemented using modern fullstack technologies and secure API integrations." 
  },
  { 
    year: "Dec 2024", 
    title: "Care Connect", 
    company: "Personal Project", 
    desc: "Developed 'Care Connect', a healthcare-focused web application designed to connect patients with medical professionals efficiently. Implemented using modern fullstack technologies and secure API integrations."
  },
  { 
    year: "2022 - 2024", 
    title: "High School Graduation", 
    company: "Karaikudi Maharishi Vidya Mandir", 
    desc: "Completed schooling with a focus on Computer Science and Mathematics, building foundational logic and problem-solving skills." 
  },
];

  // --- END UPDATED TIMELINE DATA ---

  return (
    <section
      id="about"
      className="min-h-screen pt-28 pb-20 px-6 text-left relative overflow-hidden bg-black transition-all duration-500"
      // Added an optional subtle section glow on hover
      style={{ boxShadow: isHovering ? '0 0 80px rgba(0, 200, 255, 0.15)' : 'none' }}
    >
      
      <div className="relative z-10 max-w-6xl mx-auto"> 
        {/* 1. NEW: Title Block */}
        <div className="text-center mb-16" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 tracking-tight">
            MY CAPABILITIES
          </h2>
          <p className="text-lg sm:text-xl text-sky-300">
            A journey through my stack, core skills, and passion projects.
          </p>
        </div>
        
        {/* 2. Main Content Grid (Animation + Cards) */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Profile Animation Placeholder */}
          <div className="flex justify-center" data-aos="fade-right">
          <Animation />
        </div>
          
          {/* Right: About Cards Grid (Enhanced Interaction) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aboutCards.map((card, index) => (
              <div
                key={index}
                className="relative bg-black/40 backdrop-blur-md rounded-2xl p-6 shadow-2xl 
                           border border-sky-500/30 
                           transform transition-all duration-500 
                           hover:scale-[1.03] hover:border-sky-400/80 hover:bg-black/50"
                // Subtle shadow changes on hover
                style={{ boxShadow: '0 0 15px rgba(0, 180, 255, 0.2)' }}
              >
                {/* Title with Icon (Idea 3) */}
                <h3 className="text-xl font-bold text-sky-400 mb-2 flex items-center">
                  {getIcon(card.title)}
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-sky-100 text-base">
                  {card.description}
                </p>
                
                {/* Visual Glow on Hover */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                     style={{ background: 'radial-gradient(circle at 100% 0, rgba(0, 200, 255, 0.2), transparent 70%)' }}
                ></div>
              </div>
            ))}
          </div>
        </div>
        
        {/* 3. NEW: Timeline / Experience Section */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-center text-white mb-10 tracking-wide" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              CAREER HIGHLIGHTS
          </h3>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-sky-500/20 hidden md:block"></div>
            
            {/* Timeline Items */}
            {timelineItems.map((item, idx) => (
              <div key={idx} className={`mb-8 flex ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} justify-center w-full`}>
                <div className="flex md:w-1/2">
                  <div className={`p-6 rounded-xl bg-black/50 border border-sky-600/50 shadow-lg w-full transform transition duration-300 hover:shadow-sky-500/40 hover:scale-[1.01] ${idx % 2 === 0 ? 'md:mr-8 text-right' : 'md:ml-8 text-left'}`}>
                    <div className="flex items-center mb-1">
                      <ZapIcon className="text-sky-400 mr-2 shrink-0 md:hidden" />
                      <p className="text-sm font-semibold text-sky-400 uppercase tracking-wider">{item.year}</p>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-md text-sky-200 mb-2">{item.company}</p>
                    <p className="text-gray-300 text-sm">{item.desc}</p>
                  </div>
                  {/* Dot on the timeline */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 bg-sky-500 rounded-full border-2 border-black"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
