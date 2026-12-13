import React, { Suspense, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import Experience3D from './Experience3D';
import { subscribeScene } from '../../stores/scrollStore';

export function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function SceneCanvas() {
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeScene, setActiveScene] = useState('home');

  useEffect(() => {
    setWebglSupported(detectWebGL());

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    const unsub = subscribeScene((sceneName) => setActiveScene(sceneName));

    return () => {
      mq.removeEventListener('change', onChange);
      unsub();
    };
  }, []);

  if (!webglSupported || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-10 ${
        activeScene === 'order' ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <Canvas
        dpr={[1, 1.5]}
        shadows={false}
        camera={{ fov: 38, position: [0, 0.15, 6] }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <Suspense fallback={null}>
          <Experience3D />
        </Suspense>
      </Canvas>
    </div>
  );
}
