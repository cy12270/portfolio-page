import { projects } from '@/lib/projects';
import { ProjectCard } from './project-card';

export function ProjectShowcase() {
  return (
    <section id="projects" className="py-20 animate-in fade-in-0 duration-1000 delay-300 fill-mode-both">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            My Work
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A selection of projects that I'm proud of.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
