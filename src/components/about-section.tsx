import { SkillsChart } from './skills-chart';

export function AboutSection() {
  return (
    <section id="about" className="bg-card/30 py-20 animate-in fade-in-0 duration-1000 delay-500 fill-mode-both">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col justify-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              About Me
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              I am a dedicated web developer with a passion for creating beautiful,
              functional, and user-centric digital experiences. With a background
              in both design and development, I bring a holistic approach to
              every project I work on.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              My goal is to continuously learn and adapt to new technologies,
              ensuring that I can deliver modern and effective solutions. I
              thrive in collaborative environments and am always eager to take
              on new challenges.
            </p>
          </div>
          <div>
            <SkillsChart />
          </div>
        </div>
      </div>
    </section>
  );
}
