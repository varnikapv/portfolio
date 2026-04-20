/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants/data';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col border-x border-brand-line mx-4 md:mx-12 lg:mx-24 pt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 flex-grow">
        <div className="lg:col-span-8 flex flex-col justify-end p-8 md:p-12 lg:p-20 border-r border-brand-line">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <span className="design-label mb-2">Portfolio / {new Date().getFullYear()}</span>
            <span className="design-label">{PERSONAL_INFO.role}</span>
          </motion.div>

          <motion.h1 
            className="text-[12vw] sm:text-[10vw] lg:text-[7.5vw] leading-[0.9] font-serif italic font-normal tracking-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Crafting Digital <br />
            <span className="font-sans not-italic font-black uppercase tracking-tighter">Architecture.</span>
          </motion.h1>

          <motion.p 
            className="text-lg text-brand-accent font-light leading-relaxed max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {PERSONAL_INFO.intro}
          </motion.p>
        </div>

        <div className="lg:col-span-4 bg-brand-surface p-8 md:p-12 lg:p-20 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <span className="design-label mb-6">Perspective</span>
            <p className="text-sm text-brand-accent leading-relaxed mb-12">
              {PERSONAL_INFO.brandStatement}
            </p>
            
            <div className="flex flex-col gap-4">
              <a 
                href="#work"
                className="group flex items-center justify-between border border-brand-line p-4 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-fg hover:text-brand-bg transition-all duration-300"
              >
                <span>Selected Works</span>
                <span className="text-lg">→</span>
              </a>
              <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-brand-dim mt-4">
                <span>San Francisco</span>
                <span>UTC-8</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator - Artistic flair style */}
      <div className="h-20 border-t border-brand-line flex items-center px-12 justify-between">
        <span className="design-label">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-brand-line" />
      </div>
    </section>
  );
}

