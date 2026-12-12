import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SafeImage from './SafeImage';
import { PICKLE_DATA } from '../data/pickleData';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollStory() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Initial states for stages a -> g
        gsap.set('.ss-grandma', { opacity: 1, y: 0, scale: 1 });
        gsap.set('.ss-hogplum', { x: -32, y: -115, rotation: -6, scale: 0.78, opacity: 1 });
        gsap.set('.ss-plate-group', { opacity: 0.3, y: 14, scale: 0.96 });
        gsap.set('.ss-knife-slice', { x: -80, opacity: 0, rotation: -12 });
        gsap.set('.ss-pieces', { opacity: 0, scale: 0.8 });
        gsap.set('.ss-masala', { y: -110, opacity: 0, scale: 0.85 });
        gsap.set('.ss-pickle-mix', { opacity: 0, scale: 0.85, rotation: 0 });
        gsap.set('.ss-jar-empty', { opacity: 0, y: 36, scale: 0.9 });
        gsap.set('.ss-jar-full', { opacity: 0, scale: 0.96 });
        gsap.set('.ss-jar-lid', { y: -34, opacity: 0 });
        gsap.set('.ss-jar-glow', { opacity: 0, scale: 0.75 });
        gsap.set('.ss-final-badge', { opacity: 0, y: 12, scale: 0.9 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top top',
            end: '+=3400',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.22) setActiveStep(0);
              else if (p < 0.42) setActiveStep(1);
              else if (p < 0.6) setActiveStep(2);
              else if (p < 0.76) setActiveStep(3);
              else setActiveStep(4);
            },
          },
        });

        // Stage a -> b: Hog plums rest in grandma's hand, then fall onto plate.png with slight rotation & bounce; grandma fades out
        tl.to('.ss-plate-group', { opacity: 1, y: 0, scale: 1, duration: 0.45 }, 0.1)
          .to(
            '.ss-hogplum',
            {
              x: 0,
              y: 44,
              rotation: 18,
              scale: 0.96,
              duration: 0.75,
              ease: 'power2.in',
            },
            0.25
          )
          .to(
            '.ss-hogplum',
            {
              y: 34,
              rotation: 10,
              duration: 0.18,
              ease: 'power1.out',
            },
            1.0
          )
          .to(
            '.ss-hogplum',
            {
              y: 44,
              rotation: 14,
              duration: 0.18,
              ease: 'bounce.out',
            },
            1.18
          )
          .to('.ss-grandma', { opacity: 0, y: -18, scale: 0.92, duration: 0.55 }, 0.45)

          // Stage c: Knife slides across; whole hog plums cross-fade into hogplum-pieces.png
          .to('.ss-knife-slice', { x: 80, opacity: 1, rotation: 8, duration: 0.5, ease: 'power2.inOut' }, 1.45)
          .to('.ss-knife-slice', { opacity: 0, duration: 0.25 }, 1.95)
          .to('.ss-hogplum', { opacity: 0, scale: 0.85, duration: 0.4 }, 1.75)
          .to('.ss-pieces', { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.5)' }, 1.8)

          // Stage d: Masala (masala.png) drops from above onto pieces with gentle bounce
          .to('.ss-masala', { y: 18, opacity: 1, scale: 1, duration: 0.55, ease: 'bounce.out' }, 2.35)

          // Stage e: Cross-fade to pickle-mix.png with a stirring wobble
          .to('.ss-pieces, .ss-masala', { opacity: 0, scale: 0.9, duration: 0.4 }, 3.0)
          .to('.ss-pickle-mix', { opacity: 1, scale: 1, duration: 0.45 }, 3.05)
          .to('.ss-pickle-mix', { rotation: -8, duration: 0.16, ease: 'sine.inOut' }, 3.5)
          .to('.ss-pickle-mix', { rotation: 8, duration: 0.18, ease: 'sine.inOut' }, 3.66)
          .to('.ss-pickle-mix', { rotation: -5, duration: 0.16, ease: 'sine.inOut' }, 3.84)
          .to('.ss-pickle-mix', { rotation: 0, duration: 0.16, ease: 'sine.inOut' }, 4.0)

          // Stage f: Mix slides into jar (jar.png), then cross-fades to jar-full.png & lid closes
          .to('.ss-plate-group', { opacity: 0, y: 24, duration: 0.4 }, 4.25)
          .to('.ss-jar-empty', { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power2.out' }, 4.25)
          .to('.ss-pickle-mix', { y: 40, scale: 0.55, opacity: 0, duration: 0.55, ease: 'power2.in' }, 4.35)
          .to('.ss-jar-empty', { opacity: 0, duration: 0.45 }, 4.85)
          .to('.ss-jar-full', { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 4.85)
          .to('.ss-jar-lid', { y: 0, opacity: 1, duration: 0.45, ease: 'bounce.out' }, 5.1)

          // Stage g: Finished jar glows + title & Sharadamma Special badge revealed
          .to('.ss-jar-glow', { opacity: 1, scale: 1.08, duration: 0.55, ease: 'sine.out' }, 5.35)
          .to('.ss-final-badge', { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, 5.45);
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="scroll-story"
      className="relative bg-gradient-to-b from-cream via-cream-warm/70 to-cream border-b border-turmeric/25"
    >
      <div
        ref={triggerRef}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 min-h-screen flex flex-col justify-center"
      >
        {/* Header */}
        <div className="mb-5 sm:mb-7 text-center">
          <span className="inline-block rounded-full bg-turmeric/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-tamarind">
            How It’s Made
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-chilli-deep">
            From Ajji’s Palm to Your Jar
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left: Pinned Visual Stage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto h-[350px] sm:h-[420px] lg:h-[460px] w-full max-w-md rounded-3xl border-2 border-turmeric/35 bg-cream shadow-warm overflow-hidden p-4 flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(244,169,34,0.16),transparent_68%)]"
              />

              {!reducedMotion ? (
                <>
                  {/* Stage a: Grandma holding hog plums */}
                  <div className="ss-grandma absolute top-4 left-6 z-10 w-32 h-40 sm:w-36 sm:h-44 pointer-events-none">
                    <SafeImage
                      src="images/grandma.png"
                      alt="Sharadamma Ajji holding hog plums"
                      fallbackType="grandma"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Stage a -> b: Hog plums falling onto plate */}
                  <div className="ss-hogplum absolute z-30 w-24 h-24 sm:w-28 sm:h-28 pointer-events-none">
                    <SafeImage
                      src="images/hogplum.png"
                      alt="Green hog plums"
                      fallbackType="hogplum"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Stage b -> c: Plate & Knife */}
                  <div className="ss-plate-group absolute bottom-10 left-1/2 -translate-x-1/2 z-10 w-64 h-28 sm:w-72 sm:h-32 pointer-events-none">
                    <SafeImage
                      src="images/plate.png"
                      alt="Plate and kitchen knife"
                      fallbackType="plate"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Stage c: Animated knife slice pass */}
                  <div className="ss-knife-slice absolute top-[48%] left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                    <div className="h-1.5 w-28 rounded-full bg-gradient-to-r from-transparent via-white to-slate-300 shadow-md" />
                  </div>

                  {/* Stage c: Chopped hog plum pieces */}
                  <div className="ss-pieces absolute top-[42%] left-1/2 -translate-x-1/2 z-20 w-44 h-28 sm:w-48 sm:h-32 pointer-events-none">
                    <SafeImage
                      src="images/hogplum-pieces.png"
                      alt="Chopped hog plum pieces"
                      fallbackType="hogplum-pieces"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Stage d: Masala dropping from above */}
                  <div className="ss-masala absolute top-[30%] left-1/2 -translate-x-1/2 z-30 w-44 h-24 sm:w-48 sm:h-28 pointer-events-none">
                    <SafeImage
                      src="images/masala.png"
                      alt="Pickle masala spices"
                      fallbackType="masala"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Stage e: Stirred pickle mix */}
                  <div className="ss-pickle-mix absolute top-[40%] left-1/2 -translate-x-1/2 z-20 w-44 h-28 sm:w-52 sm:h-32 pointer-events-none">
                    <SafeImage
                      src="images/pickle-mix.png"
                      alt="Spiced hog plum pickle mix"
                      fallbackType="pickle-mix"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Stage f: Empty jar receiving mix */}
                  <div className="ss-jar-empty absolute inset-0 z-10 flex items-center justify-center p-10 pointer-events-none">
                    <SafeImage
                      src="images/jar.png"
                      alt="Empty glass jar"
                      fallbackType="jar"
                      className="h-56 w-56 sm:h-64 sm:w-64 object-contain"
                    />
                  </div>
                </>
              ) : null}

              {/* Stage f -> g: Full glowing jar + closed lid + title & Sharadamma Special badge */}
              <div
                className={`ss-jar-full ${
                  reducedMotion ? 'relative opacity-100' : 'absolute inset-0'
                } z-30 flex flex-col items-center justify-center p-6 pointer-events-none`}
              >
                <div
                  aria-hidden="true"
                  className={`ss-jar-glow absolute h-60 w-60 rounded-full bg-gradient-to-tr from-turmeric/45 via-chilli/25 to-amber-300/40 blur-2xl ${
                    reducedMotion ? 'opacity-100' : ''
                  }`}
                />

                <div className="relative flex flex-col items-center">
                  {/* Lid closing indicator */}
                  <div
                    className={`ss-jar-lid -mb-3 z-20 h-4 w-24 rounded-full bg-gradient-to-r from-amber-600 via-turmeric to-amber-700 border border-tamarind/60 shadow ${
                      reducedMotion ? 'opacity-100 translate-y-0' : ''
                    }`}
                  />
                  <div className="relative z-10 h-52 w-52 sm:h-60 sm:w-60">
                    <SafeImage
                      src="images/jar-full.png"
                      alt="Finished full jar of Ambate Uppinakayi"
                      fallbackType="jar-full"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                {/* Final revealed Title & Sharadamma Special badge */}
                <div
                  className={`ss-final-badge relative z-30 mt-2 rounded-2xl bg-cream/95 border-2 border-turmeric px-4 py-2 text-center shadow-lg ${
                    reducedMotion ? 'opacity-100' : ''
                  }`}
                >
                  <span className="inline-block rounded-full bg-turmeric/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-tamarind">
                    {PICKLE_DATA.subTitle}
                  </span>
                  <p className="font-display text-lg font-extrabold text-chilli-deep leading-tight">
                    {PICKLE_DATA.mainTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 5 Recipe Steps */}
          <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
            {PICKLE_DATA.recipeSteps.map((item, idx) => {
              const isActive = reducedMotion || activeStep === idx;
              return (
                <div
                  key={item.step}
                  className={`rounded-2xl border-2 p-3.5 sm:p-4 transition-all duration-300 ${
                    isActive
                      ? 'bg-cream border-turmeric shadow-warm scale-[1.01]'
                      : 'bg-cream/65 border-turmeric/20 opacity-65'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${item.accent}`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-tamarind">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-tamarind/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
