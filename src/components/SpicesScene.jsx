import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { detectWebGL } from './three/SceneCanvas';
import { scrollStore, setActiveScene } from '../stores/scrollStore';
import { PICKLE_DATA } from '../data/pickleData';

gsap.registerPlugin(ScrollTrigger);

export default function SpicesScene() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const slotRefs = useRef([]);
  const [staticFallback, setStaticFallback] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStaticFallback(mq.matches || !detectWebGL());

    scrollStore.spiceSlotEls = slotRefs.current;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.set('.spice-slot-card', { opacity: 0.28, y: 14, scale: 0.96 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: '+=150%',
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
            onLeaveBack: () => setActiveScene('fruit'),
            onUpdate: (self) => {
              scrollStore.spices = self.progress;
              if (self.isActive) setActiveScene('spices');
            },
          },
        });

        PICKLE_DATA.spicesSection.items.forEach((_, idx) => {
          tl.to(
            `.spice-slot-card-${idx}`,
            { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
            0.1 + idx * 0.26
          );
        });

        tl.addLabel('spices-end', 1.8);
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => {
      scrollStore.spiceSlotEls = [];
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="spices" className="relative text-obsidian">
      <div
        ref={pinRef}
        className="relative z-20 min-h-screen w-full overflow-hidden flex flex-col justify-center py-16 sm:py-20 pointer-events-none"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-chilli-deep">
              {PICKLE_DATA.spicesSection.eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-obsidian">
              {PICKLE_DATA.spicesSection.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-espresso/85">
              {PICKLE_DATA.spicesSection.subtitle}
            </p>
          </div>

          {/* 5 Spices in a row on desktop (md:grid-cols-5), 2 columns on mobile (grid-cols-2) */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-5 items-stretch pointer-events-auto">
            {PICKLE_DATA.spicesSection.items.map((spice, idx) => (
              <div
                key={spice.id}
                className={`spice-slot-card spice-slot-card-${idx} flex flex-col items-center text-center rounded-2xl border border-espresso/10 bg-white/45 p-3 sm:p-4 backdrop-blur-sm will-change-transform ${
                  idx === 4 ? 'col-span-2 md:col-span-1 w-[48%] md:w-full mx-auto' : ''
                } ${staticFallback ? 'opacity-100' : ''}`}
              >
                {/* Reserved 3D Object Area strictly ABOVE the name chip */}
                <div
                  ref={(el) => {
                    slotRefs.current[idx] = el;
                  }}
                  className="h-24 sm:h-32 w-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  {staticFallback && (
                    <span className="h-10 w-10 rounded-full bg-turmeric/40 border border-turmeric-deep/40" />
                  )}
                </div>

                {/* Name Chip strictly BELOW the 3D object */}
                <span className="mt-2 inline-block rounded-full bg-white/95 border border-turmeric/50 px-3 py-1 font-serif text-xs sm:text-sm font-bold text-obsidian shadow-sm">
                  {spice.name}
                </span>

                <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-espresso/80">
                  {spice.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
