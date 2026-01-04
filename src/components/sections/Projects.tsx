import React from 'react';
import { SectionContainer } from '@/components/ui/section-container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PROFILE } from '@/data/profile';
import { Github, ExternalLink } from 'lucide-react';
export function Projects() {
  return (
    <SectionContainer id="projects">
      <SectionHeading title="Selected Projects" number="03." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROFILE.projects.map((project, idx) => (
          <Card key={idx} className="bg-navy-900/50 border-border/50 hover:border-primary/50 transition-all duration-300 flex flex-col group">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <div className="flex gap-3">
                  <a href={project.github} className="text-muted-foreground hover:text-primary">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary">
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div>
                <span className="text-xs font-mono uppercase text-primary">Problem</span>
                <p className="text-sm text-muted-foreground">{project.problem}</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-primary">Approach</span>
                <p className="text-sm text-muted-foreground">{project.approach}</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-primary">Impact</span>
                <p className="text-sm text-foreground font-medium">{project.impact}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map(tech => (
                  <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-navy-800 text-muted-foreground">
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