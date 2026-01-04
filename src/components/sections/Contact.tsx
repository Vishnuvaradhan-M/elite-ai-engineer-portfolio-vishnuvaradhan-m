import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROFILE } from '@/data/profile';
import { Button } from '@/components/ui/button';
import { Mail, Github, Linkedin } from 'lucide-react';
export function Contact() {
  return (
    <SectionContainer id="contact" className="pb-32">
      <SectionHeading title="Get In Touch" number="06." />
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">Let's Collaborate.</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I'm currently looking for new opportunities in Data Science, AI research and engineering. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <div className="flex flex-wrap justify-center gap-6 pt-4">
          <Button asChild size="lg" className="h-14 px-8 rounded-full">
            <a href={`mailto:${PROFILE.email}`}>
              <Mail className="mr-2 h-5 w-5" /> Say Hello
            </a>
          </Button>
          <div className="flex items-center gap-4">
             <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all bg-navy-900/50">
               <Github className="h-6 w-6" />
             </a>
             <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all bg-navy-900/50">
               <Linkedin className="h-6 w-6" />
             </a>
          </div>
        </div>
        <div className="pt-12 text-sm text-muted-foreground font-mono space-y-2">
          <p className="hover:text-primary transition-colors cursor-default">{PROFILE.email}</p>
          <p className="hover:text-primary transition-colors cursor-default">{PROFILE.phone}</p>
        </div>
      </div>
      <footer className="mt-20 pt-8 border-t border-border/20 text-center">
        <p className="text-sm font-mono text-muted-foreground">
          Built with React & Tailwind. Designed for high performance and reliability.
        </p>
      </footer>
    </SectionContainer>
  );
}