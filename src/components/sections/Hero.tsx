import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/data/profile';
import { ArrowRight, FileText } from 'lucide-react';
import { generateResumePDF } from '@/lib/resume-generator';
export function Hero() {
  const handleDownload = () => {
    generateResumePDF();
  };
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
          Data Science & AI Engineer.
        </h2>
        <h3 className="text-2xl md:text-4xl font-bold text-muted-foreground/60 mb-8">
          I build production-ready AI systems and data pipelines.
        </h3>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          I am a Data Science and AI Engineer based in <span className="text-foreground font-semibold">Coimbatore, India</span>, with hands-on experience building real-world backend and AI systems. My work spans machine learning, deep learning, Retrieval-Augmented Generation (RAG), computer vision, and scalable API development using FastAPI and MongoDB.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" className="h-12 px-8">
            <a href="#projects">
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8" onClick={handleDownload}>
            <FileText className="mr-2 h-4 w-4" /> Download Resume
          </Button>
        </div>
      </motion.div>
    </div>
  );
}