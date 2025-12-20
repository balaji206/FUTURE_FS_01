import { useRef, useEffect } from 'react';
import gsap from 'gsap'; // 1. Import GSAP directly

// --- Import Images (Recommended for Vite) ---
// Make sure these paths match your actual folder structure
import careImg from '../assets/care.png';
import trackerImg from '../assets/tracker.png';
import gameImg from '../assets/game.png';
import mahalImg from '../assets/mahal.png';

// --- ChromaGrid Component ---
const ChromaGrid = ({ items, className = '', radius = 300, damping = 0.45, fadeOut = 0.6, ease = 'power3.out' }) => {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!rootRef.current) return;

    const el = rootRef.current;

    // GSAP QuickSetter for performance
    setX.current = gsap.quickSetter(el, '--x', 'px');
    setY.current = gsap.quickSetter(el, '--y', 'px');

    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);

    return () => {
      gsap.killTweensOf(pos.current);
    };
  }, []); // Run once on mount

  const moveTo = (x, y) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true,
    });
  };

  const handleMove = e => {
    if (!rootRef.current) return;
    const r = rootRef.current.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  const handleCardMove = e => {
    const c = e.currentTarget;
    const rect = c.getBoundingClientRect();
    c.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    c.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative w-full h-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 p-4 ${className}`} 
      style={{
        '--r': `${radius}px`,
        '--x': '50%',
        '--y': '50%',
      }}
    >
      {/* 2. Global Style for Hover Glow (Fixes the <style jsx> crash) */}
      <style>{`
        .chroma-card:hover {
          border-color: var(--card-glow) !important;
          box-shadow: 0 0 40px var(--card-glow) !important;
        }
      `}</style>

      {items.map((c, i) => (
        <article
          key={i}
          onMouseMove={handleCardMove}
          // Remove main onClick to prevent conflict, rely on buttons
          className="chroma-card group relative flex flex-col w-full h-[450px] rounded-[20px] overflow-hidden border border-white/10 transition-all duration-500 cursor-pointer bg-black/40 shadow-2xl hover:-translate-y-2"
          style={{
            '--card-glow': c.glowColor, 
            '--spotlight-color': 'rgba(255,255,255,0.1)',
          }}
        >
          {/* Background Gradient */}
          <div
            className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-20 z-0"
            style={{ background: c.gradient }}
          />
          
          {/* Spotlight */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-10 opacity-0 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 70%)',
            }}
          />

          {/* HUD Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10 group-hover:border-[var(--card-glow)] transition-colors duration-300 z-30 rounded-tl-[20px]"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10 group-hover:border-[var(--card-glow)] transition-colors duration-300 z-30 rounded-br-[20px]"></div>

          {/* Image */}
          <div className="relative z-10 h-[220px] bg-gray-900/30 flex items-center justify-center border-b border-white/5 overflow-hidden">
            <div className="w-full h-full relative group-hover:scale-[1.05] transition-transform duration-700 ease-out">
              {c.image ? (
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-950">
                    <p className="text-2xl font-bold text-white/10 font-['Orbitron'] tracking-widest">
                    {c.imagePlaceholder}
                    </p>
                </div>
              )}
            </div>
          </div>

          {/* Content Container (Z-Index 50 ensures buttons are clickable) */}
          <div className="relative z-50 flex-1 p-6 bg-gray-950/60 backdrop-blur-xl flex flex-col justify-between">
             
             <div>
                <div className="flex flex-wrap gap-2 mb-3">
                    {c.tech.map((t, idx) => (
                        <span 
                          key={idx} 
                          className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-wider text-gray-300 border border-white/10 px-2 py-1 rounded-[4px] bg-white/5 group-hover:border-[var(--card-glow)] group-hover:text-white transition-colors duration-300"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <h3 
                  className="text-xl font-bold text-white font-['Orbitron'] tracking-wide mb-2 transition-colors duration-300"
                  style={{ textShadow: '0 0 10px rgba(0,0,0,0.5)' }}
                >
                    <span className="group-hover:text-[var(--card-glow)] transition-colors duration-300">{c.title}</span>
                </h3>
                <p className="text-xs text-gray-400 font-['JetBrains_Mono'] leading-relaxed line-clamp-3">
                    {c.subtitle}
                </p>
             </div>

            {/* Footer / Buttons */}
            <footer className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-3">
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-black bg-white hover:bg-[var(--card-glow)] hover:text-white transition-all duration-300 py-2 rounded-[4px] font-['Orbitron'] shadow-lg z-50"
              >
                Launch
              </a>
              <a
                href={c.Github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-white/10 hover:border-[var(--card-glow)] hover:text-white hover:bg-white/5 transition-all duration-300 py-2 rounded-[4px] font-['Orbitron'] z-50"
              >
                Code
              </a>
            </footer>
          </div>
        </article>
      ))}

      {/* Global Lighting Effects */}
      <div
        ref={fadeRef}
        className="absolute inset-0 pointer-events-none transition-opacity duration-[250ms] z-40"
        style={{
          backdropFilter: 'grayscale(0.5) brightness(0.8)',
          WebkitBackdropFilter: 'grayscale(0.5) brightness(0.8)',
          background: 'rgba(0,0,0,0.001)',
          maskImage:
            'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.90)30%,rgba(255,255,255,0.78)45%,rgba(255,255,255,0.65)60%,rgba(255,255,255,0.50)75%,rgba(255,255,255,0.32)88%,transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.90)30%,rgba(255,255,255,0.78)45%,rgba(255,255,255,0.65)60%,rgba(255,255,255,0.50)75%,rgba(255,255,255,0.32)88%,transparent 100%)',
          opacity: 1,
        }}
      />
    </div>
  );
};

// --- App Component ---
function App() {
  const projectList = [
    {
      title: "Care Connect",
      description:
        "A fullstack app to find doctors by specialization. Built using MERN stack (MongoDB, Express, React, Node.js).",
      link: "https://capstone-careconnect4.netlify.app/",
      Github: "https://github.com/kalviumcommunity/S82_Balaji_Capstone_CareConnect.git",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      image: careImg, // Using imported image
    },
    {
      title: "Weather Tracker",
      description:
        "A React app that fetches real-time weather data and suggests destinations based on filters. Features location, cost, and filters.",
      link: "https://weather-tracker1.netlify.app/",
      Github: "https://github.com/balaji206/Weather-Tracker",
      tech: ["React", "Tailwindcss", "API"],
      image: trackerImg, // Using imported image
    },
    {
      title: "Game Hub",
      description:
        "GameHub is a React-based mini game app with dark mode, featuring Tic Tac Toe, Typing Test, and Card Flip Memory Game.",
      link: "https://game-hub-fun.netlify.app/",
      Github: "https://github.com/balaji206/Game-Hub.git",
      tech: ["React", "Tailwindcss", "JavaScript"],
      image: gameImg, // Using imported image
    },
    {
      title: "Book Your Space",
      description:
        "A full-featured platform for booking wedding mahals and party halls with filtering and real-time availability.",
      link: "https://hallify-z12v-git-frontend-deploy-balaji-ss-projects-d86c23e4.vercel.app/",
      Github: "https://github.com/balaji206/Hallify.git",
      tech: ["React", "TailwindCSS"],
      image: mahalImg, // Using imported image
    },
  ];

  const colorMap = [
    { 
        glowColor: "rgba(6, 182, 212, 0.6)", // Cyan (Terminal)
        gradient: "linear-gradient(145deg, rgba(6,182,212,0.4), #000)" 
    },
    { 
        glowColor: "rgba(139, 92, 246, 0.6)", // Violet (Nebula)
        gradient: "linear-gradient(145deg, rgba(139,92,246,0.4), #000)" 
    },
    { 
        glowColor: "rgba(234, 179, 8, 0.6)", // Amber/Gold (Warning Light)
        gradient: "linear-gradient(145deg, rgba(234,179,8,0.4), #000)" 
    },
    { 
        glowColor: "rgba(16, 185, 129, 0.6)", // Emerald (System OK)
        gradient: "linear-gradient(145deg, rgba(16,185,129,0.4), #000)" 
    },
  ];

  const chromaItems = projectList.map((project, index) => ({
    title: project.title,
    subtitle: project.description,
    url: project.link,
    Github: project.Github,
    tech: project.tech,
    image: project.image,
    ...colorMap[index % colorMap.length],
  }));

  return (
    <section id="projects" className="min-h-screen pt-28 pb-20 px-6 bg-black relative overflow-hidden font-sans">
      
       {/* 🏁 BACKGROUND OVERLAY */}
       <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
       </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tighter font-['Orbitron']">
            PROJECT<span className="text-indigo-500">_LOGS</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
             <span className="w-12 h-[1px] bg-indigo-500/50"></span>
             <p className="text-xs uppercase tracking-[0.4em] text-indigo-400 font-bold font-['JetBrains_Mono']">
               Deployment Archive // Status: Live
             </p>
             <span className="w-12 h-[1px] bg-indigo-500/50"></span>
          </div>
        </div>

        <div className="relative w-full mx-auto min-h-[1000px] xl:min-h-[600px]">
            <ChromaGrid
              items={chromaItems}
              radius={400}
              damping={0.25}
              fadeOut={0.7}
              ease="power3.out"
            />
        </div>
      </div>
    </section>
  );
}

export default App;