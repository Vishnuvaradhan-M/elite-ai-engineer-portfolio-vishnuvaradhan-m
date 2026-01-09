import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROFILE } from '@/data/profile';
import { Button } from '@/components/ui/button';
import { Mail, Github, Linkedin, FileText } from 'lucide-react';
import { generateResumePDF } from '@/lib/resume-generator';
export function Contact() {
  return (
    <SectionContainer id="contact" className="pb-20">
      <SectionHeading title="Get In Touch" number="06." />
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight text-foreground">Let's Collaborate.</h2>
        <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
          I'm currently looking for new opportunities in Data Science and AI Engineering. 
          Whether you have a query or just want to connect, feel free to reach out!
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button asChild size="lg" className="h-14 px-8 rounded-full font-semibold shadow-lg shadow-primary/20">
            <a href={`mailto:${PROFILE.email}`}>
              <Mail className="mr-2 h-5 w-5" /> Say Hello
            </a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="h-14 px-8 rounded-full font-semibold border-border hover:bg-navy-900"
            onClick={generateResumePDF}
          >
            <FileText className="mr-2 h-5 w-5" /> Download Resume
          </Button>
        </div>
        <div className="flex justify-center gap-6 pt-6">
           <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all bg-navy-900/50" aria-label="GitHub Profile">
             <Github className="h-6 w-6" />
           </a>
           <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all bg-navy-900/50" aria-label="LinkedIn Profile">
             <Linkedin className="h-6 w-6" />
           </a>
        </div>
        <div className="pt-8 text-sm font-mono space-y-2 text-muted-foreground/60">
          <p>{PROFILE.location}</p>
          <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="block hover:text-primary transition-colors">
            {PROFILE.phone}
          </a>
        </div>
      </div>
      <footer className="mt-32 pt-8 border-t border-border/10 text-center">
        <p className="text-xs font-mono text-muted-foreground/40 max-w-xs mx-auto">
          Built with React, TypeScript, and Tailwind CSS. Hosted on Cloudflare.
        </p>
      </footer>
    </SectionContainer>
  );
}