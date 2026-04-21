import {Link} from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, index }) {

  const isResearch = project.type?.toLowerCase().includes('research');
  const linkPath = isResearch ? `/research/${project.id}` : `/project/${project.id}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }} // Efecto cascada
    >
    <Link to={linkPath} className="group">
    <div className="bg-card border border-zinc-800 rounded-2xl p-6 flex flex-col h-full hover:border-zinc-700 transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className={`${project.color} w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold shadow-lg`}>
          {project.title.charAt(0)}
        </div>
        <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border ${
          project.status === 'Completed' 
          ? 'bg-green-500/10 text-green-400 border-green-500/20' 
          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
        }`}>
          {project.status}
        </span>
      </div>
      
      <div className="mb-4">
        <p className="text-zinc-500 text-xs font-medium mb-1">{project.year} · {project.type}</p>
        <h3 className="text-white text-xl font-bold group-hover:text-accent transition-colors">
          {project.title}
        </h3>
      </div>
      
      <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <span key={tag} className="text-[11px] bg-zinc-900 text-zinc-300 px-3 py-1 rounded-md border border-zinc-800">
            {tag}
          </span>
        ))}
      </div>
    </div>
    </Link>
    </motion.div>
  );
}