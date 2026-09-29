import ProjectCard from './ProjectCard';
import { researchWorks } from '../data/research';
import { localizeProject } from '../content/localize';
import { useContent, useLang } from '../content/useContent';

export default function ResearchShowcase() {
  const lang = useLang();
  const { sections } = useContent();

  const items = researchWorks.map((work) =>
    localizeProject(work, lang)
  );

  return (
    <section
      id="research"
      className="px-6 md:px-8 max-w-5xl mx-auto py-24 border-t border-border/50"
    >
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-text-secondary text-xs uppercase tracking-widest font-medium mb-3">
            {sections.research.eyebrow}
          </h2>

          <h3 className="text-4xl md:text-5xl font-light text-text-primary leading-tight">
            {sections.research.title}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {items.map((work, index) => (
          <ProjectCard
            key={work.id}
            project={work}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}