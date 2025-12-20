import { Home, LayoutGrid, Mail, User, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener to change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME', icon: <Home size={18} /> },
    { id: 'about', label: 'ABOUT', icon: <User size={18} /> },
    { id: 'skills', label: 'SKILLS', icon: <Cpu size={18} /> }, // 🚀 Added Skills
    { id: 'projects', label: 'PROJECTS', icon: <LayoutGrid size={18} /> },
    { id: 'contact', label: 'CONTACT', icon: <Mail size={18} /> },
  ];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of the navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4 shadow-[0_0_30px_rgba(99,102,241,0.15)]'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs group-hover:animate-pulse">
            SB
          </div>
          <h1 className="text-xl font-bold text-white tracking-widest font-['Orbitron'] group-hover:text-indigo-400 transition-colors">
            BALAJI<span className="text-indigo-500">.DEV</span>
          </h1>
        </div>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 px-2 py-1.5 rounded-full border border-white/5 backdrop-blur-md">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className="relative px-4 py-2 rounded-full text-sm font-medium text-gray-400 transition-all duration-300 hover:text-white hover:bg-white/10 group font-['JetBrains_Mono']"
            >
              <span className="flex items-center gap-2 relative z-10">
                {item.icon}
                <span className="tracking-wide">{item.label}</span>
              </span>
              
              {/* Hover Glow Effect */}
              <span className="absolute inset-0 rounded-full bg-indigo-500/10 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Icon (Placeholder for responsiveness) */}
        <div className="md:hidden text-white">
           {/* You can add a hamburger menu implementation here if needed */}
           <div className="w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer">
              <span className="w-full h-0.5 bg-indigo-500"></span>
              <span className="w-3/4 h-0.5 bg-white self-end"></span>
              <span className="w-full h-0.5 bg-indigo-500"></span>
           </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;