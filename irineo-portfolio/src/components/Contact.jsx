import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <footer id="contact" className="px-6 max-w-5xl mx-auto py-24 border-t border-zinc-900">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-zinc-500 text-xs uppercase tracking-[0.2em] font-bold mb-4">Contact</h2>
          <h3 className="text-3xl md:text-4xl text-white font-bold mb-6">
            Ready to take the next step in my career.<br />
          </h3>
          <p className="text-zinc-400 max-w-sm">
            Open to discuss about new opportunities and collaborative projects where efficiency is the priority.
          </p>
        </div>

        <div className="flex flex-col gap-6 justify-center md:items-end">
          <a 
            href="mailto:irineohi215@gmail.com" 
            className="text-white text-lg font-medium hover:text-accent transition-colors flex items-center gap-3">
            irineohi215@gmail.com
          </a>
          <a href="mailto:irineohiriart@alu.frlp.utn.edu.ar" 
              className="text-white text-lg font-medium hover:text-accent transition-colors flex items-center gap-3">
              irineohiriart@alu.frlp.utn.edu.ar
            </a>
          <div className="flex gap-6">
            <a href="https://github.com/irineohiriart215" target="_blank" className="p-3 bg-zinc-900 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all">
              GitHub
            </a>
            <a href="https://linkedin.com/in/irineo-hiriart-0274161b0" target="_blank" className="p-3 bg-zinc-900 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all">
              LinkedIn
            </a>
          </div>
          
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <MapPin size={14} />
            <span>La Plata, Argentina</span>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
          © 2026 · Irineo Hiriart · UTN FRLP
        </p>
        <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
          Made with React & Tailwind
        </p>
      </div>
    </footer>
  );
}