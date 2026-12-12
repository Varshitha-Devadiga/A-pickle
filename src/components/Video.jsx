import React from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function Video() {
  const embedSrc = `https://www.youtube.com/embed/${PICKLE_DATA.youtubeId}?rel=0`;

  return (
    <section id="video" className="bg-cream-warm/50 py-16 sm:py-20 border-b border-turmeric/20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-block rounded-full bg-chilli/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-chilli-deep">
            Recipe Video
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-tamarind">
            {PICKLE_DATA.videoCaption}
          </h2>
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl border-4 border-turmeric/40 bg-tamarind p-2 sm:p-3 shadow-warm">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={embedSrc}
              title="Watch Ajji make Ambate Uppinakayi"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <p className="mt-4 text-center text-sm font-medium text-tamarind/75">
          {PICKLE_DATA.videoCaption} •{' '}
          <a
            href={PICKLE_DATA.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-chilli underline underline-offset-2 hover:text-chilli-deep"
          >
            Open on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
