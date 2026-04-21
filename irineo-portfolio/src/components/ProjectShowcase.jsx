import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function ProjectShowcase() {
  return (
    <section id="projects" className="px-6 max-w-5xl mx-auto py-20 border-t border-zinc-900">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-zinc-500 text-xs uppercase tracking-[0.2em] font-bold mb-2">Portfolio</h2>
          <h3 className="text-3xl text-white font-bold">Featured Projects</h3>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}