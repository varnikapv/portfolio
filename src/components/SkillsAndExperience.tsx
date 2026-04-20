/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SKILLS, EXPERIENCE } from '../constants/data';

export function SkillsAndExperience() {
  return (
    <section id="about" className="mx-4 md:mx-12 lg:mx-24 border-x border-brand-line">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Experience Section */}
        <div className="p-8 lg:p-20 border-r border-brand-line border-b lg:border-b-0">
          <div className="mb-16">
            <span className="design-label mb-2">Perspective</span>
            <h2 className="text-4xl font-bold italic font-serif">Deep Roots.</h2>
          </div>
          
          <div className="space-y-16">
            {EXPERIENCE.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-brand-dim font-bold">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-brand-accent/60 mb-4 font-bold">
                  {exp.company}
                </p>
                <p className="text-xs text-brand-dim leading-relaxed max-w-md">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div className="p-8 lg:p-20 bg-brand-surface border-b border-brand-line lg:border-b-0">
          <div className="mb-16">
            <span className="design-label mb-2">Abilities</span>
            <h2 className="text-4xl font-bold italic font-serif">The Stack.</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-brand-line border border-brand-line">
            {SKILLS.map((skillGroup, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-brand-bg hover:bg-brand-surface transition-colors"
              >
                <h4 className="design-label mb-6">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2 text-[10px]">
                  {skillGroup.items.map((item) => (
                    <span 
                      key={item}
                      className="text-brand-accent uppercase tracking-widest font-bold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 flex items-center justify-between border-t border-brand-line pt-12">
            <div className="max-w-[200px]">
              <p className="text-[10px] text-brand-dim uppercase tracking-widest leading-relaxed">
                Code as a medium for artistic architecture.
              </p>
            </div>
            <a 
              href="#contact" 
              className="text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-4 hover:opacity-50 transition-opacity"
            >
              Collaborate <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

