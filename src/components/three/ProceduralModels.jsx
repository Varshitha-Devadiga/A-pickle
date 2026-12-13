import React, { Suspense, useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { resolvePublicUrl } from '../MediaBox';

// Shared organic skin bump texture generated procedurally in memory (zero external requests)
let cachedBumpTexture = null;
function getOrganicBumpTexture() {
  if (cachedBumpTexture || typeof document === 'undefined') return cachedBumpTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 118 + Math.floor(Math.random() * 28);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    cachedBumpTexture = new THREE.CanvasTexture(canvas);
    cachedBumpTexture.wrapS = THREE.RepeatWrapping;
    cachedBumpTexture.wrapT = THREE.RepeatWrapping;
    cachedBumpTexture.repeat.set(3, 3);
  }
  return cachedBumpTexture;
}

function useOptionalGLB(relativePath) {
  const [exists, setExists] = useState(false);
  const url = resolvePublicUrl(relativePath);

  useEffect(() => {
    let active = true;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (active && res.ok && !ct.includes('text/html')) {
          setExists(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [url]);

  return { exists, url };
}

function LoadedGLB({ url, scale = 1 }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return <primitive object={cloned} scale={scale} />;
}

export function HogPlumWhole({ scale = 1 }) {
  const bump = useMemo(() => getOrganicBumpTexture(), []);
  const { exists, url } = useOptionalGLB('models/hogplum.glb');

  if (exists) {
    return (
      <Suspense fallback={null}>
        <LoadedGLB url={url} scale={scale} />
      </Suspense>
    );
  }

  return (
    <group scale={scale}>
      {/* Slightly stretched glossy green hog plum */}
      <mesh scale={[0.78, 1.08, 0.78]}>
        <sphereGeometry args={[0.42, 28, 24]} />
        <meshPhysicalMaterial
          color="#6B9E1E"
          roughness={0.22}
          metalness={0.02}
          clearcoat={0.65}
          clearcoatRoughness={0.2}
          bumpMap={bump}
          bumpScale={0.012}
        />
      </mesh>
      {/* Tiny woody stem */}
      <mesh position={[0, 0.46, 0]} rotation={[0.15, 0, 0.1]}>
        <cylinderGeometry args={[0.025, 0.035, 0.12, 10]} />
        <meshStandardMaterial color="#4A2E1B" roughness={0.85} />
      </mesh>
    </group>
  );
}

export function HogPlumHalf({ showSeed = false, scale = 1 }) {
  const bump = useMemo(() => getOrganicBumpTexture(), []);
  const isLeft = showSeed;

  return (
    <group scale={scale}>
      {/* Outer green peel hemisphere */}
      <mesh
        scale={[0.78, 1.08, 0.78]}
        rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
      >
        <sphereGeometry args={[0.42, 24, 20, 0, Math.PI]} />
        <meshPhysicalMaterial
          color="#67991C"
          roughness={0.25}
          clearcoat={0.55}
          clearcoatRoughness={0.24}
          bumpMap={bump}
          bumpScale={0.01}
        />
      </mesh>
      {/* Flat pale flesh inner face */}
      <mesh
        scale={[0.78, 1.08, 1]}
        rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
      >
        <circleGeometry args={[0.41, 24]} />
        <meshPhysicalMaterial color="#E9F2B3" roughness={0.35} clearcoat={0.25} side={THREE.DoubleSide} />
      </mesh>
      {/* Oval fibrous seed inside Half A */}
      {showSeed && (
        <mesh position={[0.02, 0, 0]} scale={[0.45, 0.72, 0.36]}>
          <sphereGeometry args={[0.2, 16, 14]} />
          <meshStandardMaterial color="#C5945A" roughness={0.8} bumpMap={bump} bumpScale={0.02} />
        </mesh>
      )}
    </group>
  );
}

export function SteelBowl({ scale = 1 }) {
  const { exists, url } = useOptionalGLB('models/bowl.glb');

  const latheGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.75, 0.0),
      new THREE.Vector2(1.08, 0.16),
      new THREE.Vector2(1.36, 0.56),
      new THREE.Vector2(1.48, 0.92),
      new THREE.Vector2(1.55, 0.96),
      new THREE.Vector2(1.48, 1.0),
      new THREE.Vector2(1.39, 0.9),
      new THREE.Vector2(1.26, 0.54),
      new THREE.Vector2(0.98, 0.2),
      new THREE.Vector2(0.68, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  if (exists) {
    return (
      <Suspense fallback={null}>
        <LoadedGLB url={url} scale={scale} />
      </Suspense>
    );
  }

  return (
    <mesh geometry={latheGeo} scale={scale} position={[0, -0.45 * scale, 0]}>
      <meshPhysicalMaterial
        color="#D8DDE3"
        metalness={1}
        roughness={0.18}
        clearcoat={0.35}
        clearcoatRoughness={0.15}
      />
    </mesh>
  );
}

export function GlassJarBody({ scale = 1 }) {
  const { exists, url } = useOptionalGLB('models/jar.glb');

  const jarGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.86, 0.0),
      new THREE.Vector2(0.96, 0.08),
      new THREE.Vector2(0.98, 1.48),
      new THREE.Vector2(0.84, 1.72),
      new THREE.Vector2(0.74, 1.82),
      new THREE.Vector2(0.74, 2.02),
      new THREE.Vector2(0.78, 2.04),
      new THREE.Vector2(0.68, 2.04),
      new THREE.Vector2(0.66, 1.8),
      new THREE.Vector2(0.88, 1.46),
      new THREE.Vector2(0.86, 0.12),
      new THREE.Vector2(0.0, 0.1),
    ];
    return new THREE.LatheGeometry(pts, 44);
  }, []);

  if (exists) {
    return (
      <Suspense fallback={null}>
        <LoadedGLB url={url} scale={scale} />
      </Suspense>
    );
  }

  return (
    <mesh geometry={jarGeo} scale={scale} position={[0, -0.95 * scale, 0]}>
      <meshPhysicalMaterial
        color="#F8FCFF"
        transmission={0.92}
        thickness={0.65}
        roughness={0.05}
        ior={1.5}
        transparent
        opacity={1}
      />
    </mesh>
  );
}

export function JarRedLid({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.78, 0.8, 0.24, 36]} />
        <meshPhysicalMaterial
          color="#B92B1C"
          roughness={0.3}
          metalness={0.15}
          clearcoat={0.4}
        />
      </mesh>
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.04, 36]} />
        <meshPhysicalMaterial color="#A32215" roughness={0.38} metalness={0.1} />
      </mesh>
    </group>
  );
}
