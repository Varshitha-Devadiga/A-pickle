import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import SceneCanvas from './components/three/SceneCanvas';
import HeroScene from './components/HeroScene';
import FruitScene from './components/FruitScene';
import SpicesScene from './components/SpicesScene';
import OrderScene from './components/OrderScene';
import CartDrawer from './components/CartDrawer';
import StorySection from './components/StorySection';
import VideoSection from './components/VideoSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import { useCart } from './hooks/useCart';
import { subscribeScene } from './stores/scrollStore';

const SCENE_BG = {
  home: '#FFF7E8', // Warm cream
  fruit: '#EEF4CE', // Light green-yellow
  spices: '#FCE39C', // Warm turmeric
  order: '#4D110C', // Deep chilli red
  story: '#0D0907', // Obsidian for Story/Video/FAQ
};

export default function App() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [activeScene, setActiveScene] = useState('home');

  useEffect(() => subscribeScene((sceneName) => setActiveScene(sceneName)), []);

  return (
    <div className="min-h-screen flex flex-col text-cream overflow-x-hidden">
      {/* Fixed Scene Background Layer (z-0, behind Grandma photo & 3D Canvas) */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: SCENE_BG[activeScene] || SCENE_BG.home }}
        className="fixed inset-0 z-0 transition-colors duration-700 ease-out pointer-events-none"
      />

      {/* Fixed Transparent 3D Canvas (z-10) */}
      <SceneCanvas />

      <Navbar cartCount={cart.totalCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        <HeroScene />
        <FruitScene />
        <SpicesScene />
        <OrderScene
          cart={cart}
          onAddToCart={cart.addItem}
          onOpenCart={() => setCartOpen(true)}
        />

        {/* Normal HTML Sections (z-20 with opaque dark-warm backgrounds covering fixed canvas) */}
        <div className="relative z-20">
          <StorySection />
          <VideoSection />
          <FaqSection />
        </div>
      </main>

      <div className="relative z-20">
        <Footer />
      </div>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </div>
  );
}
