import React, { useState } from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block rounded-full bg-turmeric/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-tamarind">
            Common Questions
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-chilli-deep">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {PICKLE_DATA.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border-2 border-turmeric/30 bg-cream-warm/50 overflow-hidden transition"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-lg font-bold text-tamarind">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-turmeric/25 text-lg font-bold text-tamarind transition-transform ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-tamarind/80">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
