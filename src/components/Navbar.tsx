/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants/data';

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-brand-bg/80 backdrop-blur-md border-b border-brand-line pointer-events-none"
    >
      <div className="pointer-events-auto">
        <a href="#" className="font-sans text-lg font-extrabold tracking-tighter hover:opacity-70 transition-opacity">
          {PERSONAL_INFO.name.split(' ').join('.').toUpperCase()}
        </a>
      </div>
      
      <div className="hidden md:flex gap-10 pointer-events-auto">
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dim hover:text-brand-fg transition-colors"
          >
            {link.name}
          </a>
        ))}
      </div>
      
      <div className="pointer-events-auto flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
          <span className="text-[9px] uppercase tracking-widest text-brand-dim">Available</span>
        </div>
        <a 
          href="#contact"
          className="text-[10px] font-bold uppercase tracking-widest border border-brand-line px-5 py-2 hover:bg-brand-fg hover:text-brand-bg transition-all duration-300"
        >
          Contact
        </a>
      </div>
    </motion.nav>
  );
}

