import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function ProjectShowcase() {
  return (
    <section id="projects" className="px-6 md:px-8 max-w-5xl mx-auto py-24 border-t border-zinc-900/50">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-zinc-400 text-xs uppercase tracking-widest font-medium mb-3">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-light text-white leading-tight">Engineering Projects</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}