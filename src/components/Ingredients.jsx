import React from 'react';
import { PICKLE_DATA } from '../data/pickleData';

function IngredientIcon({ id }) {
  switch (id) {
    case 'hogplum':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <ellipse cx="16" cy="17" rx="8" ry="10.5" fill="currentColor" opacity="0.9" />
          <path d="M16 6.5 Q18 3 21 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'chilli':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path d="M22 8 C22 18, 16 25, 8 26 C11 21, 14 14, 15 8 Z" fill="currentColor" />
          <path d="M18 8 Q19 4 22 4" fill="none" stroke="#2D6A3E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mustard':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="11" cy="14" r="3" fill="currentColor" />
          <circle cx="20" cy="12" r="2.8" fill="currentColor" />
          <circle cx="16" cy="20" r="3.2" fill="currentColor" />
          <circle cx="23" cy="20" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'salt':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <polygon points="10,12 16,7 22,12 18,22 10,20" fill="currentColor" opacity="0.8" />
          <polygon points="18,16 24,13 26,21 20,25" fill="currentColor" opacity="0.55" />
        </svg>
      );
    case 'turmeric':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path d="M6 22 Q16 8 26 22 Z" fill="#D48806" />
          <circle cx="16" cy="10" r="2" fill="#F4A922" />
        </svg>
      );
    case 'oil':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path d="M16 5 C21 13, 24 17, 24 21 A8 8 0 0 1 8 21 C8 17, 11 13, 16 5 Z" fill="#D48806" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Ingredients() {
  return (
    <section id="ingredients" className="bg-cream py-16 sm:py-20 border-b border-turmeric/20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-turmeric/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-tamarind">
            Pure & Honest Ingredients
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-chilli-deep">
            What Goes Into Every Jar
          </h2>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-bananaleaf/15 border border-bananaleaf/30 px-4 py-1.5 text-sm font-bold text-bananaleaf">
            <span aria-hidden="true">🌿</span>
            <span>{PICKLE_DATA.ingredientsNote}</span>
          </p>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
          {PICKLE_DATA.ingredients.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center text-center rounded-2xl border border-turmeric/30 bg-cream-warm/65 p-5 shadow-sm transition hover:border-turmeric"
            >
              <div
                className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
              >
                <IngredientIcon id={item.id} />
              </div>
              <h3 className="font-display text-lg font-bold text-tamarind">{item.name}</h3>
              <p className="mt-1 text-xs sm:text-sm text-tamarind/75">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
