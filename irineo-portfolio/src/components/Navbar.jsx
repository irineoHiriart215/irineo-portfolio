import { NavHashLink } from 'react-router-hash-link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-900/50 supports-[backdrop-filter:blur(20px)]:bg-zinc-950/90">
      <div className="flex justify-between items-center py-5 px-6 md:px-8 max-w-5xl mx-auto">
        <NavHashLink 
          smooth 
          to="/#top" 
          className="text-white font-light text-xl md:text-2xl tracking-tight hover:text-zinc-200 transition-colors duration-300 group"
        >
          Irineo Hiriart
        </NavHashLink>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          <NavHashLink 
            smooth 
            to="/#projects" 
            className="text-zinc-400 hover:text-white transition-colors duration-300 relative group after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-white after:to-transparent after:transition-all after:duration-300 hover:after:w-full"
          >
            Projects
          </NavHashLink>
          
          <NavHashLink 
            smooth 
            to="/#research" 
            className="text-zinc-400 hover:text-white transition-colors duration-300 relative group after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-white after:to-transparent after:transition-all after:duration-300 hover:after:w-full"
          >
            Research
          </NavHashLink>
          
          <NavHashLink 
            smooth 
            to="/#contact" 
            className="text-zinc-400 hover:text-white transition-colors duration-300 relative group after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-white after:to-transparent after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </NavHashLink>
        </div>
      </div>
    </nav>
  );
}