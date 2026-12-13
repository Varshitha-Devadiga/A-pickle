import React from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function VideoSection() {
  const embedSrc = `https://www.youtube.com/embed/${PICKLE_DATA.youtubeId}?rel=0`;

  return (
    <section
      id="video"
      className="scene-snap relative min-h-screen bg-espresso border-t border-cream/10 py-20 flex items-center"
    >
      <div className="pointer-events-none absolute inset-0 vignette" />
      <div className="pointer-events-none absolute inset-0 film-grain" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-turmeric">
            {PICKLE_DATA.videoEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-cream">
            {PICKLE_DATA.videoCaption}
          </h2>
        </div>

        <div className="rounded-2xl border border-turmeric/30 bg-obsidian p-2 sm:p-3 shadow-cinematic">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={embedSrc}
              title={PICKLE_DATA.videoCaption}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-cream-muted">
          <a
            href={PICKLE_DATA.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-turmeric underline underline-offset-4 hover:text-cream"
          >
            Watch directly on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
