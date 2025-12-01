import { ContactForm } from './contact-form';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 animate-in fade-in-0 duration-1000 delay-700 fill-mode-both">
      <div className="container max-w-2xl">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Get In Touch
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Have a project in mind or just want to say hello? I'd love to hear
            from you.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
