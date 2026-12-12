import React from 'react';
import Hero from './components/Hero';
import ScrollStory from './components/ScrollStory';
import Story from './components/Story';
import Video from './components/Video';
import Ingredients from './components/Ingredients';
import Order from './components/Order';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { PICKLE_DATA } from './data/pickleData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-tamarind">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-50 border-b border-turmeric/25 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-2.5 min-w-0">
            <span className="font-display text-lg sm:text-xl font-extrabold text-chilli-deep truncate">
              {PICKLE_DATA.mainTitle}
            </span>
            <span className="hidden sm:inline-block rounded-full bg-turmeric/20 border border-turmeric/40 px-2.5 py-0.5 text-xs font-bold text-tamarind">
              {PICKLE_DATA.subTitle}
            </span>
          </a>

          <a
            href="#order"
            className="shrink-0 rounded-full bg-chilli px-5 py-2 text-xs sm:text-sm font-bold text-cream shadow-sm transition hover:bg-chilli-deep"
          >
            Order Now
          </a>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <ScrollStory />
        <Story />
        <Video />
        <Ingredients />
        <Order />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
