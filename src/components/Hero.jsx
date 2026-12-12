import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SafeImage from './SafeImage';
import { PICKLE_DATA } from '../data/pickleData';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-stagger', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        });

        gsap.to('.hero-hogplum-float', {
          y: -5,
          rotation: 3,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-scroll-arrow', {
          y: 6,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden kolam-bg border-b border-turmeric/25 pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Decorative warm glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-turmeric/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-chilli/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main 2-column Hero: Grandma on left holding hog plums, Title & Kannada title on right */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
          {/* Left: Cartoon Grandma holding green hog plums in her open palm */}
          <div className="hero-stagger md:col-span-5 flex justify-center md:justify-start">
            <div className="relative w-64 h-80 sm:w-72 sm:h-[360px] lg:w-80 lg:h-[390px]">
              {/* Banana-leaf arch backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-2 top-8 rounded-t-full rounded-b-3xl bg-gradient-to-b from-turmeric/25 via-cream-warm to-bananaleaf/15 border-2 border-turmeric/30 shadow-warm"
              />

              {/* Grandmother cartoon */}
              <div className="relative z-10 h-full w-full p-3">
                <SafeImage
                  src="images/grandma.png"
                  alt="Cartoon illustration of Sharadamma Ajji smiling with her palm open"
                  fallbackType="grandma"
                  loading="eager"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Separate hog plums cluster resting on her open hand */}
              <div className="hero-hogplum-float absolute z-20 right-1 top-[30%] sm:right-1.5 sm:top-[31%] w-20 h-20 sm:w-24 sm:h-24 pointer-events-none">
                <SafeImage
                  src="images/hogplum.png"
                  alt="Fresh green hog plums in Ajji's open palm"
                  fallbackType="hogplum"
                  loading="eager"
                  className="h-full w-full object-contain drop-shadow-lg"
                />
              </div>

              {/* Caption pill under portrait */}
              <div className="absolute -bottom-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-cream border border-turmeric/40 px-4 py-1 text-xs font-bold text-tamarind shadow-sm">
                Sharadamma Ajji’s Kitchen
              </div>
            </div>
          </div>

          {/* Right: Subtitle Badge, Title, Kannada Title, Mangalore line, Tagline & Scroll Hint */}
          <div className="md:col-span-7 text-center md:text-left space-y-4">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full bg-turmeric/20 border border-turmeric/45 px-4 py-1 text-sm font-bold tracking-wide text-tamarind">
              <span>✨</span>
              <span>{PICKLE_DATA.subTitle}</span>
            </div>

            <div>
              <h1 className="hero-stagger font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.04] tracking-tight text-chilli-deep">
                {PICKLE_DATA.mainTitle}
              </h1>
              <p
                lang="kn"
                className="hero-stagger mt-1.5 font-kannada text-2xl sm:text-3xl font-bold text-bananaleaf"
              >
                {PICKLE_DATA.kannadaTitle}
              </p>
              <p className="hero-stagger mt-2 text-xs sm:text-sm font-semibold uppercase tracking-widest text-tamarind/70">
                {PICKLE_DATA.englishSubtitle}
              </p>
            </div>

            <p className="hero-stagger font-display text-xl sm:text-2xl font-bold text-turmeric-dark">
              {PICKLE_DATA.tagline}
            </p>

            <div className="hero-stagger flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href="#order"
                className="inline-flex items-center gap-2 rounded-full bg-chilli px-7 py-3.5 text-base font-bold text-cream shadow-warm transition hover:-translate-y-0.5 hover:bg-chilli-deep"
              >
                Order Fresh Jars
              </a>
              <a
                href="#scroll-story"
                className="inline-flex items-center gap-2 rounded-full border-2 border-bananaleaf/35 bg-cream px-5 py-3 text-sm sm:text-base font-bold text-bananaleaf transition hover:bg-bananaleaf hover:text-cream"
              >
                <span>{PICKLE_DATA.heroHint}</span>
                <span aria-hidden="true" className="hero-scroll-arrow inline-block text-lg leading-none">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
