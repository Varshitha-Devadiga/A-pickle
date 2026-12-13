import React, { useState } from 'react';
import { PICKLE_DATA } from '../data/pickleData';

export default function Navbar({ cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#home" className="flex items-baseline gap-2.5 min-w-0">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-cream truncate">
            {PICKLE_DATA.mainTitle}
          </span>
          <span className="hidden xl:inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-turmeric">
            {PICKLE_DATA.subTitle}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {PICKLE_DATA.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-cream-muted transition hover:text-turmeric"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Cart Icon + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center gap-2 rounded-full border border-turmeric/40 bg-cocoa/90 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-cream transition hover:border-turmeric hover:bg-cocoa"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12z" strokeLinejoin="round" />
              <path d="M6 6L5 3H2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.5" className="fill-current" />
              <circle cx="18" cy="20" r="1.5" className="fill-current" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-chilli px-1.5 text-[11px] font-bold text-cream">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-turmeric"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none" strokeWidth="2" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-cream/10 bg-espresso/95 px-4 py-4 flex flex-wrap gap-x-5 gap-y-3"
        >
          {PICKLE_DATA.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-cream-muted hover:text-turmeric"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
