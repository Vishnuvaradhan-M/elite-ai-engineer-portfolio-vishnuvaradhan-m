import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROFILE } from '@/data/profile';
export function About() {
  return (
    <SectionContainer id="about">
      <SectionHeading title="About Me" number="01." />
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-3 space-y-6">
          <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
            I am a Data Science and AI Engineer currently pursuing an Integrated M.Sc in Data Science at <span className="text-primary font-bold">Amrita Vishwa Vidyapeetham</span>. I have hands-on experience working on production-grade AI systems during my internship at <span className="text-primary font-bold">HELYXON Healthcare Solutions</span>.
          </p>
          <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
            My interests lie in building reliable machine learning systems, LLM-powered retrieval pipelines, computer vision applications, and scalable backend APIs.
          </p>
          <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
            I enjoy working on problems where research-level ideas are translated into practical, deployable systems. I am actively seeking opportunities in Data Science, AI Engineering, and LLM system development roles.
          </p>
        </div>
        <div className="md:col-span-2">
          <div className="aspect-square relative group">
            <div className="absolute inset-0 border-2 border-primary rounded translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            <div className="w-full h-full bg-navy-800 rounded overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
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