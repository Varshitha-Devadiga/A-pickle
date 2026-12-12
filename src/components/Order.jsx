import React, { useMemo, useState } from 'react';
import SafeImage from './SafeImage';
import { PICKLE_DATA } from '../data/pickleData';

function formatPrice(price, placeholder = '__') {
  return typeof price === 'number' ? `₹${price}` : `₹${placeholder}`;
}

export default function Order() {
  const [quantities, setQuantities] = useState({
    '250g': 0,
    '500g': 1,
    '1kg': 0,
  });

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    note: '',
  });

  const [errors, setErrors] = useState({});
  const [copiedUpi, setCopiedUpi] = useState(false);

  const selectedItems = useMemo(
    () =>
      PICKLE_DATA.products
        .filter((p) => (quantities[p.id] || 0) > 0)
        .map((p) => ({
          ...p,
          qty: quantities[p.id],
        })),
    [quantities]
  );

  const allPriced = useMemo(
    () => selectedItems.every((item) => typeof item.price === 'number'),
    [selectedItems]
  );

  const totalAmount = useMemo(() => {
    if (selectedItems.length === 0 || !allPriced) return null;
    return selectedItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  }, [selectedItems, allPriced]);

  const updateQty = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
    if (errors.items) {
      setErrors((prev) => ({ ...prev, items: undefined }));
    }
  };

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (selectedItems.length === 0) {
      nextErrors.items = 'Please select at least 1 jar size above.';
    }
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (!/^\d{10}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.address.trim()) {
      nextErrors.address = 'Please enter your full delivery address.';
    }
    if (!form.pincode.trim()) {
      nextErrors.pincode = 'Please enter your pincode.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const itemsLine = selectedItems
      .map((item) => {
        const linePrice =
          typeof item.price === 'number' ? `₹${item.qty * item.price}` : '₹__';
        return `${item.qty} × ${item.size} = ${linePrice}`;
      })
      .join(', ');

    const totalText = typeof totalAmount === 'number' ? `₹${totalAmount}` : '₹[total]';
    const cleanPhone = form.phone.replace(/\D/g, '');

    const lines = [
      `Hello! I'd like to order ${PICKLE_DATA.mainTitle}.`,
      `Items: ${itemsLine}${selectedItems.length > 1 ? ` (Total: ${totalText})` : ''}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${cleanPhone}`,
      `Address: ${form.address.trim()}${form.city.trim() ? `, ${form.city.trim()}` : ''}`,
      `Pincode: ${form.pincode.trim()}`,
    ];

    if (form.note.trim()) {
      lines.push(`Note: ${form.note.trim()}`);
    }

    const message = lines.join('\n');
    const url = `https://wa.me/${PICKLE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(PICKLE_DATA.payment.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(false);
    }
  };

  return (
    <section
      id="order"
      className="bg-gradient-to-b from-cream-warm/70 to-cream py-16 sm:py-24 border-b border-turmeric/20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-bananaleaf/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-bananaleaf">
            Freshly Packed to Order
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-chilli-deep">
            Order {PICKLE_DATA.mainTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-tamarind/75">
            Select your jar sizes, fill in your delivery details, and send your order straight to
            our WhatsApp.
          </p>
        </div>

        {/* 1. Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
          {PICKLE_DATA.products.map((product) => {
            const qty = quantities[product.id] || 0;
            return (
              <div
                key={product.id}
                className={`rounded-3xl border-2 p-5 sm:p-6 transition shadow-sm ${
                  qty > 0
                    ? 'border-turmeric bg-cream shadow-warm'
                    : 'border-turmeric/25 bg-cream/75'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-turmeric/20 px-3 py-0.5 text-xs font-extrabold text-tamarind">
                      {product.size}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-chilli-deep">
                      {product.label}
                    </h3>
                  </div>
                  <p className="font-display text-2xl font-extrabold text-tamarind">
                    {formatPrice(product.price, product.pricePlaceholder)}
                  </p>
                </div>

                <p className="mt-1 text-xs sm:text-sm text-tamarind/75">{product.servings}</p>

                {/* Quantity Selector */}
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-cream-warm/80 border border-turmeric/30 px-3 py-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-tamarind/75">
                    Quantity
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, -1)}
                      aria-label={`Decrease ${product.size} quantity`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-cream border border-turmeric/40 text-lg font-bold text-tamarind hover:bg-turmeric/25 transition"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-display text-lg font-extrabold text-tamarind">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, 1)}
                      aria-label={`Increase ${product.size} quantity`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-bananaleaf text-lg font-bold text-cream hover:bg-bananaleaf-light transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {errors.items && (
          <p className="mb-6 text-center text-sm font-bold text-chilli" role="alert">
            {errors.items}
          </p>
        )}

        {/* 2. Live Order Summary + Customer Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Order Form */}
          <form
            onSubmit={handleWhatsAppOrder}
            noValidate
            className="lg:col-span-7 rounded-3xl border-2 border-turmeric/30 bg-cream p-6 sm:p-8 shadow-warm space-y-4"
          >
            <h3 className="font-display text-2xl font-extrabold text-tamarind">
              Delivery Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="order-name" className="block text-xs font-bold uppercase tracking-wider text-tamarind/80">
                  Full Name *
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={form.name}
                  onChange={handleFieldChange('name')}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-turmeric/40 bg-cream-warm/40 px-3.5 py-2.5 text-sm text-tamarind focus:border-chilli focus:outline-none focus:ring-2 focus:ring-chilli/20"
                />
                {errors.name && <p className="mt-1 text-xs font-semibold text-chilli">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="order-phone" className="block text-xs font-bold uppercase tracking-wider text-tamarind/80">
                  Phone Number (10 digits) *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  inputMode="numeric"
                  value={form.phone}
                  onChange={handleFieldChange('phone')}
                  placeholder="9876543210"
                  className="mt-1.5 w-full rounded-xl border border-turmeric/40 bg-cream-warm/40 px-3.5 py-2.5 text-sm text-tamarind focus:border-chilli focus:outline-none focus:ring-2 focus:ring-chilli/20"
                />
                {errors.phone && <p className="mt-1 text-xs font-semibold text-chilli">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="order-address" className="block text-xs font-bold uppercase tracking-wider text-tamarind/80">
                Full Address *
              </label>
              <textarea
                id="order-address"
                rows={2}
                value={form.address}
                onChange={handleFieldChange('address')}
                placeholder="House / Flat no., Street, Landmark"
                className="mt-1.5 w-full rounded-xl border border-turmeric/40 bg-cream-warm/40 px-3.5 py-2.5 text-sm text-tamarind focus:border-chilli focus:outline-none focus:ring-2 focus:ring-chilli/20"
              />
              {errors.address && <p className="mt-1 text-xs font-semibold text-chilli">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="order-city" className="block text-xs font-bold uppercase tracking-wider text-tamarind/80">
                  City
                </label>
                <input
                  id="order-city"
                  type="text"
                  value={form.city}
                  onChange={handleFieldChange('city')}
                  placeholder="Mangalore / Bengaluru"
                  className="mt-1.5 w-full rounded-xl border border-turmeric/40 bg-cream-warm/40 px-3.5 py-2.5 text-sm text-tamarind focus:border-chilli focus:outline-none focus:ring-2 focus:ring-chilli/20"
                />
              </div>

              <div>
                <label htmlFor="order-pincode" className="block text-xs font-bold uppercase tracking-wider text-tamarind/80">
                  Pincode *
                </label>
                <input
                  id="order-pincode"
                  type="text"
                  inputMode="numeric"
                  value={form.pincode}
                  onChange={handleFieldChange('pincode')}
                  placeholder="575001"
                  className="mt-1.5 w-full rounded-xl border border-turmeric/40 bg-cream-warm/40 px-3.5 py-2.5 text-sm text-tamarind focus:border-chilli focus:outline-none focus:ring-2 focus:ring-chilli/20"
                />
                {errors.pincode && <p className="mt-1 text-xs font-semibold text-chilli">{errors.pincode}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="order-note" className="block text-xs font-bold uppercase tracking-wider text-tamarind/80">
                Optional Note
              </label>
              <input
                id="order-note"
                type="text"
                value={form.note}
                onChange={handleFieldChange('note')}
                placeholder="Spice preference, gift message, or bulk request"
                className="mt-1.5 w-full rounded-xl border border-turmeric/40 bg-cream-warm/40 px-3.5 py-2.5 text-sm text-tamarind focus:border-chilli focus:outline-none focus:ring-2 focus:ring-chilli/20"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-bananaleaf px-7 py-4 text-base sm:text-lg font-bold text-cream shadow-warm transition hover:-translate-y-0.5 hover:bg-bananaleaf-light"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.01c-.25.7-1.44 1.34-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
              </svg>
              Order on WhatsApp
            </button>

            {/* How to order 4-step strip */}
            <div className="pt-3 border-t border-turmeric/25">
              <p className="text-xs font-extrabold uppercase tracking-wider text-tamarind/70 mb-3">
                How to order
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-tamarind/85">
                {PICKLE_DATA.howToOrder.map((stepText, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 rounded-xl bg-cream-warm/70 border border-turmeric/25 p-2.5"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-turmeric text-[11px] font-extrabold text-tamarind">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>
          </form>

          {/* Right: Live Order Summary + Payment Info + Delivery Info */}
          <div className="lg:col-span-5 space-y-5">
            {/* Live Order Summary */}
            <div className="rounded-3xl border-2 border-turmeric/30 bg-cream p-6 shadow-warm">
              <h3 className="font-display text-xl font-extrabold text-chilli-deep">
                Order Summary
              </h3>

              {selectedItems.length === 0 ? (
                <p className="mt-3 text-sm text-tamarind/70">
                  No jars selected yet. Tap <strong>+</strong> on a jar size above.
                </p>
              ) : (
                <ul className="mt-3 divide-y divide-turmeric/20 text-sm">
                  {selectedItems.map((item) => (
                    <li key={item.id} className="flex items-center justify-between py-2.5">
                      <span className="font-semibold text-tamarind">
                        {item.qty} × {item.size}{' '}
                        <span className="text-xs font-normal text-tamarind/70">
                          ({item.label})
                        </span>
                      </span>
                      <span className="font-bold text-tamarind">
                        {typeof item.price === 'number'
                          ? `₹${item.qty * item.price}`
                          : '₹__'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-3 pt-3 border-t-2 border-dashed border-turmeric/35 flex items-center justify-between">
                <span className="font-display text-lg font-bold text-tamarind">Total</span>
                <span className="font-display text-2xl font-extrabold text-chilli-deep">
                  {typeof totalAmount === 'number' ? `₹${totalAmount}` : '₹[total]'}
                </span>
              </div>
            </div>

            {/* Payment Info Box */}
            <div className="rounded-3xl border-2 border-turmeric/30 bg-cream p-6 shadow-warm">
              <h3 className="font-display text-xl font-extrabold text-tamarind">
                UPI Payment Info
              </h3>
              <p className="mt-1 text-xs font-semibold text-bananaleaf">
                {PICKLE_DATA.payment.note}
              </p>

              <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="h-24 w-24 shrink-0 rounded-2xl border border-turmeric/35 bg-white p-1.5 shadow-sm">
                  <SafeImage
                    src={PICKLE_DATA.payment.qrImage}
                    alt="UPI payment QR code"
                    fallbackType="upi-qr"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex-1 w-full text-center sm:text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-tamarind/70">
                    UPI ID
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-turmeric/40 bg-cream-warm/70 px-3 py-2">
                    <code className="text-sm font-bold text-tamarind truncate">
                      {PICKLE_DATA.payment.upiId}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="shrink-0 rounded-lg bg-turmeric px-3 py-1 text-xs font-extrabold text-tamarind transition hover:bg-turmeric-dark hover:text-cream"
                    >
                      {copiedUpi ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Info Box */}
            <div className="rounded-3xl border-2 border-bananaleaf/25 bg-cream-warm/70 p-6 shadow-sm space-y-2 text-sm">
              <h3 className="font-display text-xl font-extrabold text-bananaleaf">
                Delivery Information
              </h3>
              <p className="text-tamarind/85">
                <strong className="text-tamarind">Coverage:</strong> {PICKLE_DATA.delivery.region}
              </p>
              <p className="text-tamarind/85">
                <strong className="text-tamarind">Delivery time:</strong>{' '}
                {PICKLE_DATA.delivery.time}
              </p>
              <p className="text-tamarind/85">
                <strong className="text-tamarind">Shipping charges:</strong>{' '}
                {PICKLE_DATA.delivery.shippingCharges}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
