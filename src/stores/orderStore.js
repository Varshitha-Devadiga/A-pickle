import { useSyncExternalStore } from 'react';

const SIZE_PIECE_COUNTS = {
  '250g': 10,
  '500g': 18,
  '1kg': 28,
};

let state = {
  selectedSize: '500g',
  quantity: 1,
  mixed: 1, // 0 = green-yellow raw pieces, 1 = deep red mixed masala
  placed: false,
  mixStartedAt: 0,
  placedAt: 0,
};

const listeners = new Set();

function emit() {
  listeners.forEach((fn) => fn());
}

export const orderActions = {
  selectSize(sizeId, quantity = 1) {
    state = {
      ...state,
      selectedSize: sizeId,
      quantity,
      mixed: 0,
      placed: false,
      mixStartedAt: performance.now(),
    };
    emit();
  },

  setQuantity(quantity) {
    state = {
      ...state,
      quantity: Math.max(1, quantity),
    };
    emit();
  },

  placeOrder() {
    state = {
      ...state,
      placed: true,
      mixed: 1,
      placedAt: performance.now(),
    };
    emit();
  },

  resetJar() {
    state = {
      ...state,
      placed: false,
      mixed: 0,
      mixStartedAt: performance.now(),
    };
    emit();
  },
};

export function getOrderSnapshot() {
  return state;
}

export function getPieceCountForSize(sizeId) {
  return SIZE_PIECE_COUNTS[sizeId] || 18;
}

export function useOrderStore() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getOrderSnapshot
  );
}
