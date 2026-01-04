import React from 'react';
import { motion } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/data/profile';
import { ArrowRight, FileText } from 'lucide-react';
import { generateResumePDF } from '@/lib/resume-generator';
export function Hero() {
  const handleDownload = () => {
    generateResumePDF();
  };
  return (
    <div className="min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Decorative Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl -z-10 opacity-20 blur-[120px] pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600 rounded-full" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="z-10"
      >
        <p className="text-primary font-mono mb-4 text-sm md:text-base font-medium tracking-wider">Hi, my name is</p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-4 tracking-tight leading-tight">
          {PROFILE.name}.
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-muted-foreground/80 mb-6 leading-tight opacity-80">
          Data Science & AI Engineer.
        </h2>
        <h3 className="text-lg md:text-xl font-semibold text-muted-foreground/70 mb-10 max-w-3xl leading-snug">
          Transforming complex data into production-ready intelligence.
        </h3>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          Based in <span className="text-foreground font-semibold">Coimbatore, India</span>, I specialize in building
          RAG pipelines, Computer Vision systems, and robust backend architectures with
          <span className="text-primary/90 font-mono text-sm ml-1">FastAPI & MongoDB</span>.
        </p>
        <div className="flex flex-wrap gap-5">
          <Button asChild size="lg" className="h-14 px-8 text-base md:text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all cursor-pointer">
            <ScrollLink to="projects" smooth={true} duration={500} offset={-80}>
              Explore My Work <ArrowRight className="ml-2 h-5 w-5" />
            </ScrollLink>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 px-8 text-base md:text-lg font-semibold border-border/60 hover:bg-navy-900 transition-colors"
            onClick={handleDownload}
          >
            <FileText className="mr-2 h-5 w-5" /> Download Resume
          </Button>
        </div>
      </motion.div>
    </div>
  );
}