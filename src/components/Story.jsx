import React from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function Story() {
  return (
    <section id="story" className="relative bg-cream py-16 sm:py-20 border-b border-turmeric/20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-cream-warm/85 border-2 border-turmeric/30 p-7 sm:p-12 shadow-warm leaf-stripe text-center">
          <span className="inline-block rounded-full bg-bananaleaf/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-bananaleaf">
            {PICKLE_DATA.subTitle}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-chilli-deep">
            {PICKLE_DATA.story.heading}
          </h2>

          <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-tamarind/85">
            {PICKLE_DATA.story.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
