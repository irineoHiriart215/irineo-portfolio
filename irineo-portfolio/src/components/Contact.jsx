import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <footer id="contact" className="px-6 md:px-8 max-w-5xl mx-auto py-28 border-t border-zinc-900/50">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div>
          <h2 className="text-zinc-400 text-xs uppercase tracking-widest font-medium mb-4">Contact</h2>
          <h3 className="text-4xl md:text-5xl font-light text-white leading-tight mb-6">
            Ready to take the next step in my career.
          </h3>
          <p className="text-zinc-400 text-lg max-w-md leading-7">
            Open to discuss about new opportunities and collaborative projects where efficiency is the priority.
          </p>
        </div>

        <div className="flex flex-col gap-8 justify-center lg:items-end">
          <div className="space-y-1">
            <a 
              href="mailto:irineohi215@gmail.com" 
              className="group block text-zinc-300 text-base font-medium hover:text-white transition-colors duration-300 border-b border-transparent hover:border-zinc-300 pb-1"
            >
              irineohi215@gmail.com
            </a>
            <a 
              href="mailto:irineohiriart@alu.frlp.utn.edu.ar" 
              className="group block text-zinc-300 text-base font-medium hover:text-white transition-colors duration-300 border-b border-transparent hover:border-zinc-300 pb-1"
            >
              irineohiriart@alu.frlp.utn.edu.ar
            </a>
          </div>
          
          <div className="flex gap-6 pt-2">
            <a 
              href="https://github.com/irineohiriart215" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-3.5 border border-zinc-800/50 rounded-xl hover:border-zinc-700 hover:bg-zinc-900/50 backdrop-blur-sm transition-all duration-300"
              aria-label="GitHub"
            >
              <Mail className="w-5 h-5 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
            </a>
            <a 
              href="https://linkedin.com/in/irineo-hiriart-0274161b0" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-3.5 border border-zinc-800/50 rounded-xl hover:border-zinc-700 hover:bg-zinc-900/50 backdrop-blur-sm transition-all duration-300"
              aria-label="LinkedIn"
            >
              <MapPin className="w-5 h-5 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
            </a>
          </div>
          
          <div className="flex items-center gap-2.5 text-zinc-500 text-sm font-medium pt-4 border-t border-zinc-800/50 pt-6">
            <MapPin size={14} className="text-zinc-600" />
            <span>La Plata, Argentina</span>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-center gap-6 pb-8">
        <p className="text-zinc-500 text-xs uppercase tracking-widest font-medium">
          © 2026 · Irineo Hiriart · UTN FRLP
        </p>
        <p className="text-zinc-500 text-xs uppercase tracking-widest font-medium">
          Made with React & Tailwind
        </p>
      </div>
    </footer>
  );
}