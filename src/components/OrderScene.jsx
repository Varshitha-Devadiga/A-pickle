import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayeredImage } from './MediaBox';
import { detectWebGL } from './three/SceneCanvas';
import { scrollStore, setActiveScene } from '../stores/scrollStore';
import { orderActions, useOrderStore } from '../stores/orderStore';
import { PICKLE_DATA } from '../data/pickleData';

gsap.registerPlugin(ScrollTrigger);

function formatPrice(price, placeholder = '__') {
  return typeof price === 'number' ? `₹${price}` : `₹${placeholder}`;
}

export default function OrderScene({ cart, onAddToCart, onOpenCart }) {
  const sectionRef = useRef(null);
  const stageSlotRef = useRef(null);
  const orderState = useOrderStore();
  const [cardQtys, setCardQtys] = useState({ '250g': 1, '500g': 1, '1kg': 1 });
  const [staticFallback, setStaticFallback] = useState(false);
  const [addedToast, setAddedToast] = useState('');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStaticFallback(mq.matches || !detectWebGL());

    scrollStore.orderStageEl = stageSlotRef.current;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'bottom 35%',
        onEnter: () => setActiveScene('order'),
        onEnterBack: () => setActiveScene('order'),
        onLeave: () => setActiveScene('story'),
        onLeaveBack: () => setActiveScene('spices'),
      });
    }, sectionRef);

    return () => {
      scrollStore.orderStageEl = null;
      ctx.revert();
    };
  }, []);

  const activeProduct = useMemo(
    () =>
      PICKLE_DATA.products.find((p) => p.id === orderState.selectedSize) ||
      PICKLE_DATA.products[1],
    [orderState.selectedSize]
  );

  const handleSelectSize = (product) => {
    orderActions.selectSize(product.id, cardQtys[product.id] || 1);
  };

  const adjustCardQty = (id, delta) => {
    const nextQty = Math.max(1, (cardQtys[id] || 1) + delta);
    setCardQtys((prev) => ({ ...prev, [id]: nextQty }));
    if (orderState.selectedSize === id) {
      orderActions.setQuantity(nextQty);
    }
  };

  const handleAddCard = (product) => {
    const qty = cardQtys[product.id] || 1;
    onAddToCart(product, qty);
    orderActions.selectSize(product.id, qty);
    setAddedToast(`Added ${qty} × ${product.size} to cart`);
    setTimeout(() => setAddedToast(''), 2200);
  };

  const handlePlaceOrder = () => {
    if (cart.totalCount === 0) {
      onAddToCart(activeProduct, cardQtys[activeProduct.id] || 1);
    }
    orderActions.placeOrder();
  };

  const quickWhatsAppUrl = useMemo(() => {
    const summaryItems =
      cart.items.length > 0
        ? cart.items
        : [
            {
              size: activeProduct.size,
              qty: cardQtys[activeProduct.id] || 1,
              price: activeProduct.price,
            },
          ];

    const itemsLine = summaryItems
      .map((item) => {
        const linePrice = typeof item.price === 'number' ? `₹${item.qty * item.price}` : '₹__';
        return `${item.qty} × ${item.size} = ${linePrice}`;
      })
      .join(', ');

    const text = `Hello! I'd like to order ${PICKLE_DATA.mainTitle} (${PICKLE_DATA.subTitle}).\nItems: ${itemsLine}`;
    return `https://wa.me/${PICKLE_DATA.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [cart.items, activeProduct, cardQtys]);

  return (
    <section
      ref={sectionRef}
      id="order"
      className="relative z-20 min-h-screen text-cream py-16 sm:py-20 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-turmeric">
            {PICKLE_DATA.orderSection.eyebrow}
          </p>
          <h2 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-cream">
            {PICKLE_DATA.orderSection.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-cream-muted">
            {PICKLE_DATA.orderSection.subtitle}
          </p>
        </div>

        {/* 2-Column Layout on Desktop (50% sticky left 3D stage, 50% right cards) / Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (Desktop sticky 50%) / Top Area (Mobile 45vh) */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 flex flex-col items-center">
            <div
              ref={stageSlotRef}
              className="w-full h-[45vh] min-h-[260px] lg:h-[62vh] flex items-center justify-center rounded-3xl border border-cream/10 bg-obsidian/20"
            >
              {staticFallback && (
                <div className="w-[70%] max-w-[260px] h-52">
                  <LayeredImage
                    src={
                      orderState.placed
                        ? PICKLE_DATA.media.layers.jarFull
                        : PICKLE_DATA.media.layers.bowlRed
                    }
                    fallbackType={orderState.placed ? 'jar-full' : 'bowl-red'}
                    alt="Ambate Uppinakayi batch preview"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
            </div>

            {/* Revealed Summary + WhatsApp CTA once "Place order" is clicked */}
            {orderState.placed && (
              <div className="pointer-events-auto mt-4 w-full rounded-2xl border border-turmeric/45 bg-obsidian/90 p-5 shadow-glow space-y-3 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-turmeric">
                      Jar Filled &amp; Sealed
                    </p>
                    <p className="font-serif text-xl font-bold text-cream">
                      {cart.totalCount} {cart.totalCount === 1 ? 'jar' : 'jars'} in your order
                    </p>
                  </div>
                  <p className="font-serif text-2xl font-bold text-turmeric">
                    {typeof cart.total === 'number' ? `₹${cart.total}` : '₹__'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="flex-1 min-w-[150px] rounded-full bg-turmeric px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition hover:bg-cream"
                  >
                    Checkout &amp; Address
                  </button>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[150px] inline-flex items-center justify-center rounded-full bg-olive px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-cream transition hover:opacity-90"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Desktop 50%): Size Cards + Quantity +/- + Add to Cart + Place Order */}
          <div className="lg:col-span-6 space-y-4 pointer-events-auto">
            {PICKLE_DATA.products.map((product) => {
              const isSelected = orderState.selectedSize === product.id;
              const qty = cardQtys[product.id] || 1;
              return (
                <div
                  key={product.id}
                  onClick={() => handleSelectSize(product)}
                  className={`cursor-pointer rounded-2xl border p-4 sm:p-5 transition backdrop-blur-sm ${
                    isSelected
                      ? 'border-turmeric bg-cocoa/95 shadow-glow'
                      : 'border-cream/15 bg-obsidian/70 hover:border-cream/35'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-turmeric">
                        {product.size}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-bold text-cream">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs text-cream-muted">{product.description}</p>
                    </div>
                    <p className="font-serif text-2xl font-bold text-cream">
                      {formatPrice(product.price, product.pricePlaceholder)}
                    </p>
                  </div>

                  <div
                    className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-cream/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3 rounded-full border border-cream/20 bg-obsidian px-3 py-1">
                      <button
                        type="button"
                        onClick={() => adjustCardQty(product.id, -1)}
                        aria-label={`Decrease ${product.size} quantity`}
                        className="h-6 w-6 text-base font-bold text-cream-muted hover:text-turmeric"
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-sm font-bold tabular-nums text-cream">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustCardQty(product.id, 1)}
                        aria-label={`Increase ${product.size} quantity`}
                        className="h-6 w-6 text-base font-bold text-cream-muted hover:text-turmeric"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddCard(product)}
                      className="rounded-full border border-turmeric/50 bg-turmeric/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-turmeric transition hover:bg-turmeric hover:text-obsidian"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}

            {addedToast && (
              <p className="text-xs font-semibold text-turmeric" role="status">
                ✓ {addedToast}
              </p>
            )}

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="flex-1 min-w-[180px] rounded-full bg-turmeric px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-obsidian shadow-cinematic transition hover:bg-cream"
              >
                Place order
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                className="rounded-full border border-cream/30 bg-obsidian/60 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-cream transition hover:border-turmeric hover:text-turmeric"
              >
                View Cart ({cart.totalCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
