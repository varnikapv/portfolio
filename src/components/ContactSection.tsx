/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, ACHIEVEMENTS } from '../constants/data';
import { Mail, Linkedin, Github, ArrowRight } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="mx-4 md:mx-12 lg:mx-24 border-x border-brand-line">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
        <div className="p-8 lg:p-20 border-r border-brand-line flex flex-col justify-end">
          <span className="design-label mb-4">Let's Connect</span>
          <h2 className="text-5xl md:text-7xl font-bold leading-[0.9] mb-12 italic font-serif">
            Ready to <br /> 
            <span className="text-brand-dim not-italic font-sans uppercase font-black">START?</span>
          </h2>
          
          <div className="space-y-12">
            <ContactLink 
              icon={<Mail className="w-5 h-5" />} 
              label="Inquiry" 
              value={PERSONAL_INFO.email} 
              href={`mailto:${PERSONAL_INFO.email}`} 
            />
            <ContactLink 
              icon={<Linkedin className="w-5 h-5" />} 
              label="Network" 
              value={PERSONAL_INFO.name} 
              href={PERSONAL_INFO.linkedin} 
            />
          </div>
        </div>

        <div className="bg-brand-surface p-8 lg:p-20 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-12">
              <span className="design-label">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-[9px] uppercase tracking-widest text-brand-dim">Live</span>
              </div>
            </div>
            
            <p className="text-sm text-brand-accent leading-relaxed mb-16">
              {PERSONAL_INFO.availability}
            </p>

            <div className="space-y-2">
              <p className="design-label mb-6">Accolades</p>
              {ACHIEVEMENTS.map((ach, i) => (
                <div key={i} className="flex justify-between items-center text-[10px] uppercase tracking-widest border-t border-brand-line/50 py-4 font-bold">
                  <span className="text-brand-dim">{ach.title}</span>
                  <span className="text-brand-accent">{ach.year}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-20 pt-12 border-t border-brand-line flex justify-between items-center">
            <span className="design-label">San Francisco / 2026</span>
            <div className="flex gap-4">
              <a href={PERSONAL_INFO.github} className="text-brand-dim hover:text-brand-fg transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <motion.a 
        href={`mailto:${PERSONAL_INFO.email}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="block bg-brand-fg text-brand-bg p-8 lg:p-12 border-t border-brand-line text-center group transition-colors"
      >
        <div className="flex items-center justify-between font-extrabold uppercase tracking-[0.2em] text-xl md:text-2xl">
          <span>START A CONVERSATION</span>
          <span className="text-3xl group-hover:translate-x-4 transition-transform duration-500">→</span>
        </div>
      </motion.a>
    </section>
  );
}

function ContactLink({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href: string }) {
  return (
    <motion.a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-8 group"
      whileHover={{ x: 10 }}
    >
      <div className="text-brand-dim group-hover:text-brand-fg transition-colors">
        {icon}
      </div>
      <div>
        <p className="design-label mb-1 group-hover:text-brand-fg transition-colors">{label}</p>
        <p className="text-lg font-bold tracking-tight uppercase">{value}</p>
      </div>
    </motion.a>
  );
}

