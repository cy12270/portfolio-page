import type { Project } from '@/lib/projects';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex h-full transform-gpu flex-col overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
      <CardHeader className="p-0">
        <Link href={`/projects/${project.slug}`} className="block">
          <Image
            src={project.image.imageUrl}
            alt={project.image.description}
            width={600}
            height={400}
            className="w-full object-cover"
            data-ai-hint={project.image.imageHint}
          />
        </Link>
      </CardHeader>
      <div className="flex flex-1 flex-col p-6">
        <CardTitle className="font-headline text-xl">
           <Link href={`/projects/${project.slug}`} className="hover:text-primary transition-colors">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription className="mt-2 flex-1">
          {project.description}
        </CardDescription>
        <CardFooter className="mt-6 p-0">
          <Button asChild variant="outline" className="group">
            <Link href={`/projects/${project.slug}`}>
              View Project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
