import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayeredImage } from './MediaBox';
import { detectWebGL } from './three/SceneCanvas';
import { scrollStore, setActiveScene } from '../stores/scrollStore';
import { PICKLE_DATA } from '../data/pickleData';

gsap.registerPlugin(ScrollTrigger);

export default function SpicesScene() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const [staticFallback, setStaticFallback] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStaticFallback(mq.matches || !detectWebGL());

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.set('.spice-label-pill', { opacity: 0.25, y: 12, scale: 0.94 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: '+=160%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            snap: {
              snapTo: 'labelsDirectional',
              duration: { min: 0.2, max: 0.5 },
              delay: 0.08,
              ease: 'power2.inOut',
            },
            onEnter: () => setActiveScene('spices'),
            onEnterBack: () => setActiveScene('spices'),
            onUpdate: (self) => {
              scrollStore.spices = self.progress;
              if (self.isActive) setActiveScene('spices');
            },
          },
        });

        PICKLE_DATA.spicesSection.items.forEach((_, idx) => {
          tl.to(
            `.spice-pill-${idx}`,
            { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
            0.15 + idx * 0.32
          );
        });

        tl.addLabel('spices-end', 2.0);
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="spices" className="relative text-obsidian">
      <div
        ref={pinRef}
        className="relative z-20 min-h-screen w-full overflow-hidden flex flex-col justify-between py-16 sm:py-20 pointer-events-none"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-chilli-deep">
            {PICKLE_DATA.spicesSection.eyebrow}
          </p>
          <h2 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-obsidian">
            {PICKLE_DATA.spicesSection.heading}
          </h2>
          <p className="mt-2 mx-auto max-w-xl text-sm sm:text-base text-espresso/85">
            {PICKLE_DATA.spicesSection.subtitle}
          </p>
        </div>

        {/* Center space reserved for 3D orbiting spice heaps & oil drop */}
        {staticFallback ? (
          <div className="mx-auto max-w-5xl px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pointer-events-auto">
            {PICKLE_DATA.spicesSection.items.map((sp) => (
              <div key={sp.id} className="rounded-2xl bg-white/80 p-3 text-center shadow">
                <div className="mx-auto h-20 w-20">
                  <LayeredImage
                    src={sp.image}
                    fallbackType={sp.fallbackType}
                    alt={sp.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-1 font-serif text-sm font-bold text-obsidian">{sp.name}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-56 sm:h-72" aria-hidden="true" />
        )}

        {/* Spice Name Labels revealed sequentially with scroll */}
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 flex flex-wrap justify-center gap-2.5 sm:gap-3 pointer-events-auto">
          {PICKLE_DATA.spicesSection.items.map((spice, idx) => (
            <div
              key={spice.id}
              className={`spice-label-pill spice-pill-${idx} rounded-full bg-white/90 border border-turmeric/40 px-4 py-1.5 shadow-sm backdrop-blur-sm will-change-transform ${
                staticFallback ? 'opacity-100' : ''
              }`}
            >
              <span className="font-serif text-xs sm:text-sm font-bold text-obsidian">
                {spice.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
