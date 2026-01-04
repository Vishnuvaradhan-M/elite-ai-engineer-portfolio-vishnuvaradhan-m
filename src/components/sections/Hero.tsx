import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/data/profile';
import { ArrowRight, FileText } from 'lucide-react';
export function Hero() {
  return (
    <div className="min-h-screen flex flex-col justify-center pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-primary font-mono mb-4">Hi, my name is</p>
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 tracking-tight">
          {PROFILE.name}.
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold text-muted-foreground mb-6 leading-tight">
          I build intelligent systems.
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
          I'm an <span className="text-foreground font-semibold">{PROFILE.role}</span> based in {PROFILE.location}, specializing in research-driven AI and scalable data engineering.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" className="h-12 px-8">
            <a href="#projects">
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8">
            <FileText className="mr-2 h-4 w-4" /> Resume
          </Button>
        </div>
      </motion.div>
    </div>
  );
}