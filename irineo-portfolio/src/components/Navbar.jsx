import { NavHashLink } from 'react-router-hash-link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-900">
      <div className="flex justify-between items-center py-6 px-6 max-w-5xl mx-auto">
        <NavHashLink smooth to="/#top" className="text-white font-bold text-lg tracking-tight hover:opacity-80 transition-opacity">
          Irineo Hiriart
        </NavHashLink>
        
        <div className="flex gap-8 text-sm font-medium">
          <NavHashLink 
            smooth 
            to="/#project" 
            className="text-zinc-400 hover:text-white transition-colors"
            activeClassName="text-white"
          >
            Project
          </NavHashLink>
          
          <NavHashLink 
            smooth 
            to="/#research" 
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Research
          </NavHashLink>
          
          <NavHashLink 
            smooth 
            to="/#contact" 
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Contact
          </NavHashLink>
        </div>
      </div>
    </nav>
  );
}