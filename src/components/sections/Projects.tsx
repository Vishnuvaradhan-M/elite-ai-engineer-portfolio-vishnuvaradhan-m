import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PROFILE } from '@/data/profile';
import { Github, ExternalLink } from 'lucide-react';
export function Projects() {
  return (
    <SectionContainer id="projects">
      <SectionHeading title="Selected Projects" number="03." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROFILE.projects.map((project, idx) => (
          <Card key={idx} className="bg-navy-900/50 border-border/50 hover:border-primary/50 transition-all duration-300 flex flex-col group h-full">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary">
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-primary font-bold tracking-wider">Problem</span>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-primary font-bold tracking-wider">Approach</span>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.approach}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-primary font-bold tracking-wider">Impact</span>
                <p className="text-sm text-foreground font-medium leading-relaxed">{project.impact}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 mt-auto">
                {project.stack.map(tech => (
                  <span key={tech} className="text-[10px] font-mono px-2 py-1 rounded bg-navy-800 text-muted-foreground border border-border/30">
                    {tech}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionContainer>
  );
}