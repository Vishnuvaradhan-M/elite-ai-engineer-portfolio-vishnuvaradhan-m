import React from 'react';
import { cn } from '@/lib/utils';
interface SectionContainerProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}
export function SectionContainer({ children, id, className }: SectionContainerProps) {
  return (
    <section 
      id={id} 
      className={cn("py-20 scroll-margin-top-16", className)}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}