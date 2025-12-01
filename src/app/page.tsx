import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/hero';
import { ProjectShowcase } from '@/components/projects/project-showcase';
import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProjectShowcase />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
