import React from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-obsidian py-10 px-4 text-center">
      <div className="mx-auto max-w-5xl space-y-2.5">
        <p className="font-serif text-xl font-bold text-turmeric">
          {PICKLE_DATA.mainTitle} · {PICKLE_DATA.subTitle}
        </p>
        <p className="text-sm text-cream-muted">
          Made with love by <span className="font-semibold text-cream">{PICKLE_DATA.madeBy}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs text-cream-muted">
          <a
            href={`https://wa.me/${PICKLE_DATA.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-turmeric underline underline-offset-4 hover:text-cream"
          >
            WhatsApp Order Support
          </a>
          <span aria-hidden="true">•</span>
          <span>FSSAI Lic. No: {PICKLE_DATA.fssaiNumber}</span>
        </div>
      </div>
    </footer>
  );
}
