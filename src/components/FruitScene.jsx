import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayeredImage } from './MediaBox';
import { detectWebGL } from './three/SceneCanvas';
import { scrollStore, setActiveScene } from '../stores/scrollStore';
import { PICKLE_DATA } from '../data/pickleData';

gsap.registerPlugin(ScrollTrigger);

export default function FruitScene() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stageRef = useRef(null);
  const [staticFallback, setStaticFallback] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStaticFallback(mq.matches || !detectWebGL());

    scrollStore.fruitStageEl = stageRef.current;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.set('.fruit-ing-row', { opacity: 0, x: 20 });
        gsap.set('.fruit-ing-line', { scaleX: 0 });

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
            onEnter: () => setActiveScene('fruit'),
            onEnterBack: () => setActiveScene('fruit'),
            onLeaveBack: () => setActiveScene('home'),
            onUpdate: (self) => {
              scrollStore.fruit = self.progress;
              if (self.isActive) setActiveScene('fruit');
            },
          },
        });

        PICKLE_DATA.fruitSection.ingredients.forEach((_, idx) => {
          const at = 0.25 + idx * 0.28;
          tl.to(`.fruit-ing-row-${idx}`, { opacity: 1, x: 0, duration: 0.32 }, at).to(
            `.fruit-ing-line-${idx}`,
            { scaleX: 1, duration: 0.32 },
            at + 0.05
          );
        });

        tl.addLabel('fruit-end', 2.2);
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => {
      scrollStore.fruitStageEl = null;
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="fruit" className="relative text-obsidian">
      <div
        ref={pinRef}
        className="relative z-20 min-h-screen w-full overflow-hidden flex items-center py-16 sm:py-20 pointer-events-none"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left / Top reserved stage for 3D splitting hog plums */}
            <div className="lg:col-span-6 flex justify-center">
              <div
                ref={stageRef}
                className="w-full h-[38vh] min-h-[220px] lg:h-[58vh] flex items-center justify-center"
              >
                {staticFallback && (
                  <div className="flex items-center justify-center gap-3 w-[75%] max-w-[300px] h-56">
                    <LayeredImage
                      src={PICKLE_DATA.media.layers.hogplumHalfA}
                      fallbackType="hogplum-half-a"
                      alt="Split hog plum half"
                      className="h-36 w-28 object-contain -rotate-12"
                    />
                    <LayeredImage
                      src={PICKLE_DATA.media.layers.hogplumHalfB}
                      fallbackType="hogplum-half-b"
                      alt="Split hog plum half"
                      className="h-36 w-28 object-contain rotate-12"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right / Bottom: Ingredient Names */}
            <div className="lg:col-span-6 space-y-5 pointer-events-auto">
              <div className="text-center lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-olive">
                  {PICKLE_DATA.fruitSection.eyebrow}
                </p>
                <h2 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-obsidian">
                  {PICKLE_DATA.fruitSection.heading}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-cocoa/80">
                  {PICKLE_DATA.fruitSection.subtitle}
                </p>
              </div>

              <ul className="space-y-3">
                {PICKLE_DATA.fruitSection.ingredients.map((name, idx) => (
                  <li
                    key={name}
                    className={`fruit-ing-row fruit-ing-row-${idx} flex items-center gap-3.5 will-change-transform ${
                      staticFallback ? 'opacity-100' : ''
                    }`}
                  >
                    <span className="text-xs font-extrabold tabular-nums text-olive">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-semibold text-obsidian shrink-0">
                      {name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`fruit-ing-line fruit-ing-line-${idx} h-px flex-1 origin-left bg-olive/45 will-change-transform ${
                        staticFallback ? 'scale-x-100' : ''
                      }`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
