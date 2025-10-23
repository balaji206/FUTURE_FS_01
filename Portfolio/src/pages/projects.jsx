import { useRef, useEffect, useState } from 'react';

// --- Global GSAP Reference ---
const getGsap = () => window.gsap;

// --- ChromaGrid Component ---
const ChromaGrid = ({ items, className = '', radius = 300, damping = 0.45, fadeOut = 0.6, ease = 'power3.out' }) => {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  const data = items;

  useEffect(() => {
    const gsap = getGsap();
    if (!gsap || !rootRef.current) return;

    const el = rootRef.current;

    setX.current = gsap.quickSetter(el, '--x', 'px');
    setY.current = gsap.quickSetter(el, '--y', 'px');

    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);

    return () => {
      gsap.killTweensOf(pos.current);
    };
  }, [data]);

  const moveTo = (x, y) => {
    const gsap = getGsap();
    if (!gsap) return;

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
    const gsap = getGsap();
    if (!gsap || !rootRef.current) return;

    const r = rootRef.current.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    const gsap = getGsap();
    if (!gsap) return;

    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  const handleCardClick = url => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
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
      className={`relative w-full h-full grid grid-cols-4 gap-6 p-4 ${className}`} // <-- grid with 4 columns
      style={{
        '--r': `${radius}px`,
        '--x': '50%',
        '--y': '50%',
      }}
    >
      {data.map((c, i) => (
        <article
          key={i}
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(c.url)}
          className="group relative flex flex-col w-full h-[400px] rounded-[20px] overflow-hidden border-2 border-transparent transition-colors duration-300 cursor-pointer shadow-xl hover:shadow-cyan-500/50 bg-black" // Added bg-black as the base color
          style={{
            '--card-border': c.borderColor || '#06B6D4',
            '--spotlight-color': 'rgba(255,255,255,0.3)',
          }}
        >
          {/* Background Gradient Layer - Only visible on hover */}
          <div
            className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 z-0"
            style={{ background: c.gradient }}
          />
          
          {/* Spotlight hover effect */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-20 opacity-0 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 70%)',
            }}
          />

<div className="relative z-10 h-[200px] p-[10px] box-border bg-gray-900/50 flex items-center justify-center">
  <div className="w-full h-full flex flex-col items-center justify-center p-4">
    {c.image ? (
      <img
        src={c.image}
        alt={c.title}
        className="w-full h-full object-cover rounded-lg"
      />
    ) : (
      <p className="text-3xl font-extrabold text-white text-center">
        {c.imagePlaceholder}
      </p>
    )}
  </div>
</div>

          
          <div  className="relative z-10 flex-1 p-4 box-border bg-gray-900/50 flex flex-col justify-end">
             <p className="text-sm text-gray-400 text-center mb-2">
               Tech Stack: {c.tech.join(', ')}
             </p>
             
            {/* Footer */}
            <footer className="relative z-10 text-white font-sans grid gap-1 border-t border-gray-700/50 pt-2">
              <h3 className="m-0 text-xl font-bold text-cyan-400">{c.title}</h3>
              <p className="m-0 text-sm opacity-85 line-clamp-2">{c.subtitle}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={c.url}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-white bg-cyan-600 px-3 py-1 rounded-full hover:bg-cyan-700 transition"
                >
                  View Project
                </a>
                <a
                  href={c.Github}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-white bg-gray-700 px-3 py-1 rounded-full hover:bg-gray-600 transition"
                >
                  GitHub
                </a>
              </div>
            </footer>
          </div>
        </article>
      ))}

      {/* Lighting Effects */}
      <div
        ref={fadeRef}
        className="absolute inset-0 pointer-events-none transition-opacity duration-[250ms] z-40"
        style={{
          backdropFilter: 'grayscale(1) brightness(0.78)',
          WebkitBackdropFilter: 'grayscale(1) brightness(0.78)',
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
  const [isGsapLoaded, setIsGsapLoaded] = useState(false);

  useEffect(() => {
    if (window.gsap) {
      setIsGsapLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
    script.onload = () => setIsGsapLoaded(true);
    script.onerror = () => console.error("Failed to load GSAP from CDN.");
    document.head.appendChild(script);
  }, []);

  const projectList = [
    {
      title: "Care Connect",
      description:
        "A fullstack app to find doctors by specialization. Built using MERN stack (MongoDB, Express, React, Node.js).",
      link: "https://capstone-careconnect4.netlify.app/",
      Github: "https://github.com/kalviumcommunity/S82_Balaji_Capstone_CareConnect.git",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      image: "/src/assets/care.png",
    },
    {
      title: "Weather Tracker",
      description:
        "A React app that fetches real-time weather data and suggests destinations based on filters. Features location, cost, and filters.",
      link: "https://weather-tracker1.netlify.app/",
      Github: "https://github.com/balaji206/Weather-Tracker",
      tech: ["React", "Tailwindcss", "API"],
      image: "/src/assets/tracker.png",
    },
    {
      title: "Game Hub",
      description:
        "GameHub is a React-based mini game app with dark mode, featuring Tic Tac Toe, Typing Test, and Card Flip Memory Game.",
      link: "https://game-hub-fun.netlify.app/",
      Github: "https://github.com/balaji206/Game-Hub.git",
      tech: ["React", "Tailwindcss", "JavaScript"],
      image: "/src/assets/game.png",
    },
    {
      title: "Mahal Booking",
      description:
        "A full-featured platform for booking wedding mahals and party halls with filtering and real-time availability.",
      link: "https://hallify-z12v-git-frontend-deploy-balaji-ss-projects-d86c23e4.vercel.app/",
      Github: "https://github.com/balaji206/Hallify.git",
      tech: ["React", "TailwindCSS"], // Suggested common stack for this type of app
      image: "/src/assets/mahal.png", // Update with your actual image path
    },
  ];

  const colorMap = [
    { borderColor: "#3B82F6", gradient: "linear-gradient(145deg, #1D4ED8, #000)", imagePlaceholder: "MERN Stack" },
    { borderColor: "#10B981", gradient: "linear-gradient(180deg, #059669, #000)", imagePlaceholder: "React + API" },
    { borderColor: "#F59E0B", gradient: "linear-gradient(165deg, #D97706, #000)", imagePlaceholder: "Mini Games" },
    { borderColor: "#8B5CF6", gradient: "linear-gradient(145deg, #7C3AED, #000)", imagePlaceholder: "React + Charts" },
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
    <section id="projects" className="min-h-screen pt-28 px-6 bg-black font-sans">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-10 text-center text-cyan-400">
          My Portfolio Projects
        </h2>

        {!isGsapLoaded && (
          <div className="text-center text-xl text-gray-400 my-10">
            Loading animation library (GSAP)...
          </div>
        )}

        <div className="relative w-full mx-auto" style={{ height: '**800px**' }}>
          {isGsapLoaded && (
            <ChromaGrid
              items={chromaItems}
              radius={400}
              damping={0.25}
              fadeOut={0.7}
              ease="power3.out"
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default App;