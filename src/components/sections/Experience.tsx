import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROFILE } from '@/data/profile';
export function Experience() {
  return (
    <SectionContainer id="experience">
      <SectionHeading title="Where I've Worked" number="02." />
      <div className="max-w-3xl">
        {PROFILE.experience.map((exp, idx) => (
          <div key={idx} className="relative pl-8 border-l border-border">
            <div className="absolute -left-[5px] top-2 w-[10px] h-[10px] rounded-full bg-primary" />
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-bold leading-tight text-foreground">
                {exp.role} <span className="text-primary">@ {exp.company}</span>
              </h3>
              <p className="text-sm font-mono font-medium leading-tight text-muted-foreground mb-4">{exp.period}</p>
              <p className="text-sm md:text-base leading-relaxed text-muted-foreground mb-4 italic">
                {exp.description}
              </p>
              <ul className="space-y-3">
                {exp.outcomes.map((outcome, oIdx) => (
                  <li key={oIdx} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm md:text-base leading-relaxed">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}