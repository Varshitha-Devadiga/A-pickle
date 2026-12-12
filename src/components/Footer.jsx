import React from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${PICKLE_DATA.whatsappNumber}`;

  return (
    <footer className="bg-tamarind text-cream py-10 px-4 text-center">
      <div className="mx-auto max-w-5xl space-y-2.5">
        <p className="font-display text-xl font-bold text-turmeric">
          {PICKLE_DATA.mainTitle} · {PICKLE_DATA.subTitle}
        </p>
        <p className="text-sm text-cream/90">
          Made with love by <span className="font-bold text-cream">{PICKLE_DATA.madeBy}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs sm:text-sm text-cream/80">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-turmeric underline underline-offset-4 hover:text-cream"
          >
            WhatsApp Us
          </a>
          <span aria-hidden="true">•</span>
          <span>FSSAI Lic. No: {PICKLE_DATA.fssaiNumber}</span>
        </div>
      </div>
    </footer>
  );
}
