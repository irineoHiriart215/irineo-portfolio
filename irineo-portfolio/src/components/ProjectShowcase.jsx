import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';
import { localizeProject } from '../content/localize';
import { useContent, useLang } from '../content/useContent';

export default function ProjectShowcase() {
  const lang = useLang();
  const { sections } = useContent();

  const items = projects.map((project) =>
    localizeProject(project, lang)
  );

  return (
    <section
      aria-labelledby="projects-title"
      className="px-6 md:px-8 max-w-5xl mx-auto py-24 border-t border-border/50"
    >
      <div className="mb-16">
        <p className="text-text-secondary text-xs uppercase tracking-widest font-medium mb-3">
          {sections.projects.eyebrow}
        </p>

        <h2
          id="projects-title"
          className="text-4xl md:text-5xl font-light text-text-primary leading-tight"
        >
          {sections.projects.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {items.map((project, index) => (
          <div
            key={project.id}
            className={`h-full ${index === 0 ? 'lg:col-span-2' : ''}`}
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}