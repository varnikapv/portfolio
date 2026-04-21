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
    <section className="relative min-h-screen flex flex-col border-x border-brand-line mx-4 md:mx-12 lg:mx-24 pt-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_22%,rgba(255,255,255,0.08),transparent_38%)]" />

      <div className="grid grid-cols-1 lg:grid-cols-12 flex-grow">
        <div className="lg:col-span-8 flex flex-col justify-end p-8 md:p-12 lg:p-20 border-r border-brand-line relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-10"
          >
            <span className="design-label">Varnika's Portfolio</span>
          </motion.div>

          <motion.h1 
            className="text-[12vw] sm:text-[10vw] lg:text-[7.5vw] leading-[0.9] font-serif italic font-normal tracking-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="whitespace-nowrap">Building Digital</span> <br />
            <span className="font-sans not-italic font-black uppercase tracking-tighter">Products That Last.</span>
          </motion.h1>

          <motion.p 
            className="text-lg text-brand-accent font-light leading-relaxed max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center justify-between border border-brand-line px-5 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-fg hover:text-brand-bg transition-all duration-300 min-w-52"
            >
              <span>Explore Projects</span>
              <span className="text-base group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-brand-line/60 px-5 py-4 text-[10px] font-bold uppercase tracking-widest text-brand-accent hover:border-brand-line hover:text-brand-fg transition-all duration-300 min-w-52"
            >
              Start A Conversation
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-4 bg-brand-surface p-8 md:p-12 lg:p-20 flex flex-col justify-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <span className="design-label mb-6">Core Focus</span>

            <div className="space-y-5 border border-brand-line p-6">
              <p className="text-sm text-brand-accent leading-relaxed">
                Building polished, high-performance software for teams that care about product quality from first launch to long-term scale.
              </p>

              <div className="h-px bg-brand-line" />

              <div className="space-y-3 text-[10px] uppercase tracking-widest text-brand-dim">
                <div className="flex items-center justify-between">
                  <span>Design Systems</span>
                  <span>01</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Frontend Engineering</span>
                  <span>02</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Platform Architecture</span>
                  <span>03</span>
                </div>
              </div>

              <div className="h-px bg-brand-line" />

              <div className="text-[10px] uppercase tracking-widest text-brand-dim">
                <p className="mb-3">Availability</p>
                <p className="text-brand-accent leading-relaxed text-[11px] tracking-wide normal-case">
                  {PERSONAL_INFO.availability}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#work"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute bottom-8 right-8 md:right-12 lg:right-16 group z-20"
      >
        <span className="inline-flex items-center gap-3 border border-brand-line bg-brand-bg/80 backdrop-blur-sm px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-brand-accent transition-colors duration-300 group-hover:text-brand-fg group-hover:border-brand-accent">
          <span>Scroll to explore</span>
          <span className="inline-flex items-center justify-center w-6 h-6 border border-brand-line rounded-full group-hover:border-brand-accent transition-colors duration-300">
            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform duration-300" />
          </span>
        </span>
      </motion.a>
    </section>
  );
}

