import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROFILE } from '@/data/profile';
export function About() {
  return (
    <SectionContainer id="about">
      <SectionHeading title="About Me" number="01." />
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-3 space-y-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            {PROFILE.summary}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            My journey in AI started with a fascination for computer vision during my undergraduate studies at <span className="text-primary">Amrita University</span>. Since then, I've focused on bridging the gap between cutting-edge research and production environments.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I enjoy working in the intersection of mathematical theory and engineering practice, particularly in developing robust algorithms that solve real-world problems.
          </p>
        </div>
        <div className="md:col-span-2">
          <div className="aspect-square relative group">
            <div className="absolute inset-0 border-2 border-primary rounded translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            <div className="w-full h-full bg-navy-800 rounded overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                alt={PROFILE.name} 
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500 opacity-80"
              />
              <div className="absolute inset-0 bg-primary/20 hover:bg-transparent transition-colors duration-300" />
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}