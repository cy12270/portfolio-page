import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-[calc(100vh-56px)] animate-in fade-in-0 duration-1000">
      <div className="container flex h-full max-w-4xl flex-col items-center justify-center text-center">
        <div className="mb-4 rounded-full border bg-card/80 px-4 py-1 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
          Hi, I'm a Passionate Web Developer
        </div>
        <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-6xl lg:text-7xl">
          Crafting Digital Experiences
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
          I specialize in building modern, responsive, and user-friendly web
          applications. Let's turn your ideas into reality.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a href="#projects" aria-label="Scroll to projects">
          <ArrowDown className="h-6 w-6 animate-bounce text-muted-foreground" />
        </a>
      </div>
    </section>
  );
}
