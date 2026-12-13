// Mutable high-frequency scroll & layout store written by GSAP ScrollTrigger / DOM refs and read in R3F useFrame.
export const scrollStore = {
  activeScene: 'home', // 'home' | 'fruit' | 'spices' | 'order' | 'story'
  home: 0,
  fruit: 0,
  spices: 0,
  order: 0,
  overall: 0,
  fruitStageEl: null,
  spiceSlotEls: [],
  orderStageEl: null,
};

const listeners = new Set();

export function setActiveScene(sceneName) {
  if (scrollStore.activeScene !== sceneName) {
    scrollStore.activeScene = sceneName;
    listeners.forEach((fn) => fn(sceneName));
  }
}

export function subscribeScene(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
