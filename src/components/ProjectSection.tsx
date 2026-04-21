/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '../constants/data';
import { ChevronDown } from 'lucide-react';

interface ProjectCardProps {
  project: typeof PROJECTS[0];
  index: number;
}

export function ProjectSection() {
  return (
    <section id="work" className="mx-4 md:mx-12 lg:mx-24 border-x border-brand-line">
      <div className="flex items-center justify-between border-y border-brand-line p-8 lg:px-20">
        <span className="design-label">Selected Works / 01-03</span>
        <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-brand-dim font-semibold">
          <ChevronDown className="w-3.5 h-3.5" />
          Scroll to explore
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="p-8 lg:p-12 border-b border-brand-line md:border-r last:border-r-0 flex flex-col justify-between group hover:bg-brand-surface transition-colors cursor-pointer min-h-[500px]"
    >
      <div>
        <div className="aspect-[4/5] bg-brand-bg border border-brand-line mb-8 overflow-hidden relative rounded-sm">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-bg/60 to-transparent pointer-events-none" />
        </div>
        
        <span className="design-label mb-2">{project.category}</span>
        <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
      </div>

      <div>
        <p className="text-xs text-brand-accent leading-relaxed mb-6 line-clamp-2">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span 
              key={t}
              className="text-[9px] uppercase tracking-widest border border-brand-line px-2 py-0.5 text-brand-dim rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

