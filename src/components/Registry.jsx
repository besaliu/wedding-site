import React from 'react';
import { Gift, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export default function Registry() {
  const { registry } = weddingConfig;

  return (
    <section id="registry" className="py-20 lg:py-28 bg-[#FAF7F2] relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#8C7A6B] font-semibold mb-3">
            <Gift className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Celebrate With Us</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#4A3F35] font-normal tracking-wide">
            {registry.sectionTitle}
          </h2>
          <div className="w-16 h-[1px] bg-[#C5A880] mx-auto my-4" />
          <p className="text-[#6C5840] text-sm sm:text-base font-light leading-relaxed mb-8">
            {registry.sectionSubtitle}
          </p>
          <a
            href={registry.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full bg-[#4A3F35] text-[#FAF7F2] text-xs uppercase tracking-widest font-semibold hover:bg-[#32281D] transition-colors shadow-sm"
          >
            <span>{registry.buttonText}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
