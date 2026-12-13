import React from 'react';
import { MediaImage } from './MediaBox';
import { PICKLE_DATA } from '../data/pickleData';

export default function StorySection() {
  return (
    <section
      id="story"
      className="scene-snap relative min-h-screen bg-obsidian border-t border-cream/10 py-20 flex items-center"
    >
      <div className="pointer-events-none absolute inset-0 vignette" />
      <div className="pointer-events-none absolute inset-0 film-grain" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-turmeric/25 bg-cocoa shadow-cinematic">
              <MediaImage
                src={PICKLE_DATA.media.storyPhoto}
                fallbackSrc={PICKLE_DATA.media.storyFallbackPhoto}
                alt="Sharadamma Ajji preparing traditional hog plum pickle"
                label="Sharadamma Ajji · Place story.jpg in public/images/"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-turmeric">
              {PICKLE_DATA.story.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-cream">
              {PICKLE_DATA.story.heading}
            </h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-cream-muted">
              {PICKLE_DATA.story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
