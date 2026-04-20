/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PERSONAL_INFO } from '../constants/data';

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="mx-4 md:mx-12 lg:mx-24 border-x border-brand-line border-b border-brand-line py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-8 bg-brand-surface">
      <div className="flex items-center gap-6">
        <span className="font-sans font-extrabold tracking-tighter text-lg">{PERSONAL_INFO.name.split(' ').join('.').toUpperCase()}</span>
        <div className="w-[1px] h-4 bg-brand-line" />
        <p className="text-[9px] uppercase tracking-[0.3em] text-brand-dim font-bold">
          &copy; {year} Built with Artistic Flair
        </p>
      </div>
      
      <div className="flex gap-10">
        <FooterLink href={PERSONAL_INFO.linkedin} label="LinkedIn" />
        <FooterLink href={PERSONAL_INFO.github} label="GitHub" />
        <FooterLink href="#work" label="Scroll Up" isScroll />
      </div>
    </footer>
  );
}


function FooterLink({ href, label, isScroll }: { href: string, label: string, isScroll?: boolean }) {
  return (
    <a 
      href={href} 
      className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-dim hover:text-brand-accent transition-colors"
      onClick={isScroll ? (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } : undefined}
    >
      {label}
    </a>
  );
}
