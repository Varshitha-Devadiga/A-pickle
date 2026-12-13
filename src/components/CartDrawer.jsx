import React, { useState } from 'react';
import { LayeredImage } from './MediaBox';
import { PICKLE_DATA } from '../data/pickleData';

function formatMoney(value, fallback = '₹__') {
  return typeof value === 'number' ? `₹${value}` : fallback;
}

export default function CartDrawer({ isOpen, onClose, cart }) {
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

  if (!isOpen) return null;

  const handleField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (cart.items.length === 0) {
      next.cart = 'Your cart is empty. Add a pickle jar first.';
    }
    if (!form.name.trim()) next.name = 'Full name is required.';
    const digits = form.phone.replace(/\D/g, '');
    if (!/^\d{10}$/.test(digits)) next.phone = 'Enter a valid 10-digit phone number.';
    if (!form.address.trim()) next.address = 'Delivery address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!/^\d{6}$/.test(form.pincode.trim())) next.pincode = 'Enter a valid 6-digit pincode.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const itemLines = cart.items
      .map((item) => {
        const linePrice =
          typeof item.price === 'number' ? `₹${item.qty * item.price}` : '₹__';
        return `- ${item.qty} × ${item.size} = ${linePrice}`;
      })
      .join('\n');

    const totalText = formatMoney(cart.total, '₹[total]');
    const cleanPhone = form.phone.replace(/\D/g, '');

    const lines = [
      `Hello! I'd like to order ${PICKLE_DATA.mainTitle} (${PICKLE_DATA.subTitle}).`,
      `Items:\n${itemLines}`,
      `Total: ${totalText}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${cleanPhone}`,
      `Address: ${form.address.trim()}, ${form.city.trim()} - ${form.pincode.trim()}`,
    ];

    if (form.note.trim()) {
      lines.push(`Note: ${form.note.trim()}`);
    }

    const url = `https://wa.me/${PICKLE_DATA.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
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
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-obsidian/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and checkout"
    >
      <div className="flex-1" onClick={onClose} />

      <aside className="relative h-full w-full max-w-lg overflow-y-auto border-l border-cream/15 bg-espresso p-6 text-cream shadow-cinematic space-y-6">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-cream/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-turmeric">
              Your Order
            </p>
            <h2 className="font-serif text-2xl font-bold text-cream">
              Cart & Checkout ({cart.totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-turmeric hover:text-turmeric"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        {cart.items.length === 0 ? (
          <div className="rounded-2xl border border-cream/10 bg-obsidian/60 p-6 text-center text-sm text-cream-muted">
            Your cart is currently empty. Choose a jar size in the Order section to add it here.
          </div>
        ) : (
          <div className="space-y-3">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-cream/10 bg-cocoa/70 p-4"
              >
                <div>
                  <h3 className="font-serif text-base font-bold text-cream">{item.name}</h3>
                  <p className="text-xs text-cream-muted">
                    {formatMoney(item.price, `₹${item.pricePlaceholder}`)} each
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-cream/20 bg-obsidian px-2.5 py-1">
                    <button
                      type="button"
                      onClick={() => cart.updateItemQty(item.id, -1)}
                      aria-label={`Decrease ${item.size} quantity`}
                      className="text-sm font-bold text-cream-muted hover:text-turmeric"
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-xs font-bold tabular-nums">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => cart.updateItemQty(item.id, 1)}
                      aria-label={`Increase ${item.size} quantity`}
                      className="text-sm font-bold text-cream-muted hover:text-turmeric"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => cart.removeItem(item.id)}
                    aria-label={`Remove ${item.size}`}
                    className="text-xs font-semibold text-chilli hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* Totals Breakdown */}
            <div className="rounded-2xl border border-turmeric/25 bg-obsidian/70 p-4 space-y-2 text-sm">
              <div className="flex justify-between text-cream-muted">
                <span>Subtotal</span>
                <span>{formatMoney(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between text-cream-muted">
                <span>Delivery</span>
                <span>
                  {cart.deliveryFee === 0
                    ? 'Free'
                    : formatMoney(cart.deliveryFee, PICKLE_DATA.delivery.shippingText)}
                </span>
              </div>
              <div className="flex justify-between border-t border-cream/10 pt-2 font-serif text-lg font-bold text-cream">
                <span>Total</span>
                <span className="text-turmeric">{formatMoney(cart.total)}</span>
              </div>
            </div>
          </div>
        )}

        {errors.cart && (
          <p className="text-xs font-semibold text-chilli" role="alert">
            {errors.cart}
          </p>
        )}

        {/* Checkout Validation Form */}
        <form onSubmit={handleWhatsAppCheckout} noValidate className="space-y-3.5">
          <h3 className="font-serif text-lg font-bold text-cream">Delivery Address</h3>

          <div>
            <input
              type="text"
              value={form.name}
              onChange={handleField('name')}
              placeholder="Full Name *"
              className="w-full rounded-xl border border-cream/15 bg-obsidian px-3.5 py-2.5 text-sm text-cream placeholder:text-cream-muted/50 focus:border-turmeric focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-chilli">{errors.name}</p>}
          </div>

          <div>
            <input
              type="tel"
              inputMode="numeric"
              value={form.phone}
              onChange={handleField('phone')}
              placeholder="10-Digit Phone Number *"
              className="w-full rounded-xl border border-cream/15 bg-obsidian px-3.5 py-2.5 text-sm text-cream placeholder:text-cream-muted/50 focus:border-turmeric focus:outline-none"
            />
            {errors.phone && <p className="mt-1 text-xs text-chilli">{errors.phone}</p>}
          </div>

          <div>
            <textarea
              rows={2}
              value={form.address}
              onChange={handleField('address')}
              placeholder="Full Address (House no., Street, Landmark) *"
              className="w-full rounded-xl border border-cream/15 bg-obsidian px-3.5 py-2.5 text-sm text-cream placeholder:text-cream-muted/50 focus:border-turmeric focus:outline-none"
            />
            {errors.address && <p className="mt-1 text-xs text-chilli">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <input
                type="text"
                value={form.city}
                onChange={handleField('city')}
                placeholder="City *"
                className="w-full rounded-xl border border-cream/15 bg-obsidian px-3.5 py-2.5 text-sm text-cream placeholder:text-cream-muted/50 focus:border-turmeric focus:outline-none"
              />
              {errors.city && <p className="mt-1 text-xs text-chilli">{errors.city}</p>}
            </div>
            <div>
              <input
                type="text"
                inputMode="numeric"
                value={form.pincode}
                onChange={handleField('pincode')}
                placeholder="6-Digit Pincode *"
                className="w-full rounded-xl border border-cream/15 bg-obsidian px-3.5 py-2.5 text-sm text-cream placeholder:text-cream-muted/50 focus:border-turmeric focus:outline-none"
              />
              {errors.pincode && <p className="mt-1 text-xs text-chilli">{errors.pincode}</p>}
            </div>
          </div>

          <input
            type="text"
            value={form.note}
            onChange={handleField('note')}
            placeholder="Optional Note (spice preference, bulk request)"
            className="w-full rounded-xl border border-cream/15 bg-obsidian px-3.5 py-2.5 text-sm text-cream placeholder:text-cream-muted/50 focus:border-turmeric focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-full bg-olive px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-cream shadow-cinematic transition hover:opacity-90"
          >
            Order on WhatsApp
          </button>
        </form>

        {/* UPI Payment Box */}
        <div className="rounded-2xl border border-cream/15 bg-cocoa/60 p-4 space-y-3">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-cream/15 bg-white p-1">
              <LayeredImage
                src={PICKLE_DATA.payment.qrImage}
                fallbackType="upi-qr"
                alt="UPI QR code"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-turmeric">
                UPI Payment
              </p>
              <p className="mt-0.5 text-xs text-cream-muted">{PICKLE_DATA.payment.note}</p>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-cream/15 bg-obsidian px-2.5 py-1.5">
                <code className="text-xs font-semibold text-cream truncate">
                  {PICKLE_DATA.payment.upiId}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="shrink-0 rounded bg-turmeric px-2.5 py-0.5 text-[11px] font-bold text-obsidian hover:bg-cream"
                >
                  {copiedUpi ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="rounded-2xl border border-cream/10 bg-obsidian/70 p-4 text-xs text-cream-muted space-y-1">
          <p>
            <strong className="text-cream">Delivery:</strong> {PICKLE_DATA.delivery.region}
          </p>
          <p>
            <strong className="text-cream">Estimated time:</strong> {PICKLE_DATA.delivery.time}
          </p>
          <p>
            <strong className="text-cream">Shipping:</strong> {PICKLE_DATA.delivery.shippingText}
          </p>
        </div>

        {/* 4-Step How Ordering Works Strip */}
        <div className="border-t border-cream/10 pt-4">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-turmeric">
            How ordering works
          </p>
          <ol className="grid grid-cols-2 gap-2 text-xs text-cream-muted">
            {PICKLE_DATA.howOrderingWorks.map((step, i) => (
              <li
                key={i}
                className="rounded-xl border border-cream/10 bg-obsidian/60 p-2.5 flex items-start gap-2"
              >
                <span className="font-bold text-turmeric">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
