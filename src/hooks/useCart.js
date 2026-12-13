import { useCallback, useEffect, useMemo, useState } from 'react';
import { PICKLE_DATA } from '../data/pickleData';

const STORAGE_KEY = 'ambate_uppinakayi_cart_v1';

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState(() => readStoredCart());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [items]);

  const addItem = useCallback((product, qty = 1) => {
    if (qty <= 0) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { id: product.id, size: product.size, name: product.name, qty }];
    });
  }, []);

  const updateItemQty = useCallback((id, delta) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const enrichedItems = useMemo(() => {
    return items.map((cartItem) => {
      const catalog = PICKLE_DATA.products.find((p) => p.id === cartItem.id);
      const price = catalog ? catalog.price : null;
      return {
        ...cartItem,
        price,
        pricePlaceholder: catalog ? catalog.pricePlaceholder : '__',
      };
    });
  }, [items]);

  const totalCount = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.qty, 0),
    [enrichedItems]
  );

  const allPriced = useMemo(
    () =>
      enrichedItems.length > 0 &&
      enrichedItems.every((item) => typeof item.price === 'number'),
    [enrichedItems]
  );

  const subtotal = useMemo(() => {
    if (!allPriced) return null;
    return enrichedItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  }, [enrichedItems, allPriced]);

  const deliveryFee = useMemo(() => {
    const { charge, freeAbove } = PICKLE_DATA.delivery;
    if (typeof charge !== 'number') return null;
    if (typeof subtotal === 'number' && typeof freeAbove === 'number' && subtotal >= freeAbove) {
      return 0;
    }
    return charge;
  }, [subtotal]);

  const total = useMemo(() => {
    if (typeof subtotal !== 'number') return null;
    if (typeof deliveryFee === 'number') return subtotal + deliveryFee;
    return subtotal;
  }, [subtotal, deliveryFee]);

  return {
    items: enrichedItems,
    totalCount,
    subtotal,
    deliveryFee,
    total,
    addItem,
    updateItemQty,
    removeItem,
    clearCart,
  };
}
