import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayeredImage } from './MediaBox';
import { detectWebGL } from './three/SceneCanvas';
import { scrollStore, setActiveScene } from '../stores/scrollStore';
import { PICKLE_DATA } from '../data/pickleData';

gsap.registerPlugin(ScrollTrigger);

export default function HeroScene() {
  const heroRef = useRef(null);
  const [staticFallback, setStaticFallback] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStaticFallback(mq.matches || !detectWebGL());

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        });

        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          onEnter: () => setActiveScene('home'),
          onEnterBack: () => setActiveScene('home'),
          onUpdate: (self) => {
            scrollStore.home = self.progress;
          },
        });
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden text-obsidian flex flex-col justify-between pt-8 sm:pt-12"
    >
      {/* Foreground HTML Content (z-20 above Canvas, cleanly in upper half) */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 sm:px-6 text-center space-y-2.5 sm:space-y-3.5">
        <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-turmeric-deep/35 bg-white/85 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-chilli-deep shadow-sm backdrop-blur-sm">
          <span>{PICKLE_DATA.subTitle}</span>
        </div>

        <h1 className="hero-reveal font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-obsidian">
          {PICKLE_DATA.mainTitle}
        </h1>

        <p lang="kn" className="hero-reveal font-kannada text-2xl sm:text-3xl font-bold text-olive">
          {PICKLE_DATA.kannadaTitle}
        </p>

        <p className="hero-reveal text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-cocoa/85">
          {PICKLE_DATA.englishSubtitle}
        </p>

        <div className="hero-reveal flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
          <a
            href="#order"
            className="inline-flex items-center justify-center rounded-full bg-chilli px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-cream shadow-lg transition hover:bg-chilli-deep"
          >
            Order Now
          </a>
          <a
            href="#fruit"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-espresso/30 bg-white/85 px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-obsidian transition hover:border-olive hover:text-olive"
          >
            Meet the fruit ↓
          </a>
        </div>
      </div>

      {/* Bottom Stage Spacer + Layer behind the 3D Canvas (z-0): Grandma's photo/hands cutout */}
      <div className="relative z-0 mx-auto w-full flex justify-center items-end h-[44vh] min-h-[250px] max-h-[380px]">
        <div className="w-[78%] max-w-[330px] sm:max-w-[390px] h-48 sm:h-56">
          <LayeredImage
            src={PICKLE_DATA.media.layers.grandmaHands}
            fallbackType="grandma-hands"
            alt="Sharadamma Ajji holding fresh green hog plums"
            loading="eager"
            className="h-full w-full object-contain object-bottom drop-shadow-xl"
          />
        </div>

        {/* Static fruit fallback when WebGL is disabled or reduced-motion is on */}
        {staticFallback && (
          <div className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 z-10 w-36 h-32">
            <LayeredImage
              src={PICKLE_DATA.media.layers.hogplumBunch}
              fallbackType="hogplum-bunch"
              alt="Fresh green hog plums"
              loading="eager"
              className="h-full w-full object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
}
