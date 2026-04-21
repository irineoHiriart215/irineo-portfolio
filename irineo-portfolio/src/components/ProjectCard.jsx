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
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={linkPath} className="group block h-full">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-full flex flex-col hover:border-zinc-700 transition-all duration-300">
          <div className="flex justify-between items-start mb-6">
            <div className={`${project.color} w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold border border-white/20`}>
              {project.title.charAt(0)}
            </div>
            <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-full font-medium border ${
              project.status === 'Completed' 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
            }`}>
              {project.status}
            </span>
          </div>
          
          <div className="mb-4 flex-1">
            <p className="text-zinc-600 text-xs font-medium mb-2">{project.year} · {project.type}</p>
            <h3 className="text-3xl font-light text-zinc-100 leading-tight group-hover:font-normal transition-all duration-300">
              {project.title}
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed mt-4">
              {project.description}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tags.map(tag => (
              <span key={tag} className="text-[11px] text-zinc-500 font-medium px-3 py-1 rounded-md border border-zinc-800 hover:border-zinc-700 hover:text-zinc-400 transition-colors duration-200">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}