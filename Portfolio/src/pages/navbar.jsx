import { Home, LayoutGrid, Mail, User } from 'lucide-react';

function Navbar() {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={20} /> },
    { id: 'about', label: 'About', icon: <User size={20} /> },
    { id: 'projects', label: 'Projects', icon: <LayoutGrid size={20} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={20} /> },
  ];

  return (
    <nav className="w-full fixed top-0 left-0 px-8 py-4 z-50 bg-black/30 backdrop-blur-md shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo / Brand */}
        <h1 className="text-xl font-bold text-indigo-500 tracking-wider">Balaji</h1>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                document
                  .getElementById(item.id)
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-indigo-200 hover:text-indigo-500 transition-colors font-medium tracking-wide"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
