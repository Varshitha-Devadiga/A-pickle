import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { scrollStore } from '../../stores/scrollStore';
import { getOrderSnapshot, getPieceCountForSize } from '../../stores/orderStore';
import {
  GlassJarBody,
  HogPlumHalf,
  HogPlumWhole,
  JarRedLid,
  SteelBowl,
} from './ProceduralModels';

class EnvErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.2} position={[0, 4, 2]} scale={[8, 4, 1]} color="#FFF1D6" />
          <Lightformer form="circle" intensity={1.4} position={[-4, 2, -2]} scale={3} color="#F59E0B" />
          <Lightformer form="ring" intensity={1.1} position={[4, 1, 3]} scale={3} color="#FFE4B5" />
        </Environment>
      );
    }
    return this.props.children;
  }
}

const BUNCH_OFFSETS = [
  [0, 0.25, 0],
  [-0.42, -0.05, 0.14],
  [0.44, -0.04, 0.12],
  [-0.22, -0.34, -0.1],
  [0.26, -0.32, -0.08],
];

const SPICE_CLUSTERS = [
  { color: '#B92B1C', target: [-1.15, -0.85, 0.45], startAt: 0.08 }, // Chilli red
  { color: '#C98A1E', target: [1.15, -0.85, 0.4], startAt: 0.25 }, // Mustard
  { color: '#E5A93B', target: [-1.25, -0.75, -0.45], startAt: 0.42 }, // Turmeric
  { color: '#F7F5EE', target: [1.2, -0.78, -0.4], startAt: 0.58 }, // Rock salt
];

const GREEN_COLOR = new THREE.Color('#95C13A');
const RED_COLOR = new THREE.Color('#A92216');

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function bounceOut(t) {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
  if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
  return n1 * (t -= 2.625 / d1) * t + 0.984375;
}

export default function Experience3D() {
  const { size, camera } = useThree();
  const isMobile = size.width < 768;

  // Stage groups
  const worldRef = useRef(null);
  const bunchGroupRef = useRef(null);
  const splitGroupRef = useRef(null);
  const halfARef = useRef(null);
  const halfBRef = useRef(null);
  const juiceMeshRef = useRef(null);

  const spiceGroupRef = useRef(null);
  const spiceMeshesRef = useRef([]);
  const oilDropRef = useRef(null);

  const orderGroupRef = useRef(null);
  const bowlGroupRef = useRef(null);
  const bowlPiecesRef = useRef(null);
  const bowlPiecesMatRef = useRef(null);
  const orderSpicesRef = useRef(null);

  const jarGroupRef = useRef(null);
  const jarFillRef = useRef(null);
  const jarLidRef = useRef(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Precomputed stable particle seeds for instancing (zero allocations in useFrame)
  const juiceDirs = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        return {
          dx: Math.cos(angle) * (0.9 + (i % 3) * 0.35),
          dy: 0.4 + (i % 4) * 0.3,
          dz: Math.sin(angle) * 0.7,
          s: 0.04 + (i % 3) * 0.015,
        };
      }),
    []
  );

  const spiceGrainOffsets = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2 + i * 0.3;
        const r = 0.06 + (i % 5) * 0.055;
        return [Math.cos(angle) * r, (i % 4) * 0.04, Math.sin(angle) * r];
      }),
    []
  );

  const bowlPieceSeeds = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const ring = Math.floor(i / 7);
        const angle = (i * 2.39996) % (Math.PI * 2);
        const radius = 0.18 + (i % 7) * 0.13;
        return {
          r: Math.min(0.95, radius),
          angle,
          y: -0.14 + ring * 0.14 + (i % 2) * 0.04,
          rx: (i * 0.7) % Math.PI,
          ry: (i * 1.1) % Math.PI,
          scale: 0.18 + (i % 3) * 0.04,
        };
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const active = scrollStore.activeScene;
    const order = getOrderSnapshot();

    // Hide 3D world when scrolled down to Story / Video / FAQ
    if (worldRef.current) {
      worldRef.current.visible = active !== 'story';
    }
    if (active === 'story') return;

    // Responsive camera target Z
    const baseZ = isMobile ? 7.6 : 6.0;

    // Default camera & stage visibility
    if (bunchGroupRef.current) bunchGroupRef.current.visible = false;
    if (splitGroupRef.current) splitGroupRef.current.visible = false;
    if (juiceMeshRef.current) juiceMeshRef.current.visible = false;
    if (spiceGroupRef.current) spiceGroupRef.current.visible = false;
    if (orderGroupRef.current) orderGroupRef.current.visible = false;

    // ---------------- SCENE 1: HOME ----------------
    if (active === 'home') {
      camera.position.lerp(new THREE.Vector3(0, 0.25, baseZ), 0.1);
      camera.lookAt(0, -0.25, 0);

      if (bunchGroupRef.current) {
        bunchGroupRef.current.visible = true;
        const p = clamp01(scrollStore.home);
        const homeY = (isMobile ? -1.08 : -0.98) + Math.sin(t * 1.9) * 0.05 - p * 0.35;
        bunchGroupRef.current.position.set(0, homeY, 0.35);
        bunchGroupRef.current.rotation.set(0.08, Math.sin(t * 0.7) * 0.14, Math.cos(t * 0.8) * 0.05);
        bunchGroupRef.current.scale.setScalar(isMobile ? 0.68 : 0.76);
      }
      return;
    }

    // ---------------- SCENE 2: FRUIT ----------------
    if (active === 'fruit') {
      const p = clamp01(scrollStore.fruit);
      camera.position.lerp(new THREE.Vector3(isMobile ? 0 : -0.95, 0.05, baseZ - 0.35), 0.12);
      camera.lookAt(isMobile ? 0 : -0.95, -0.15, 0);

      const centerX = isMobile ? 0 : -1.15;
      const stageY = isMobile ? 0.55 : -0.05;

      // Phase A (0 -> 0.4): bunch falls with gravity and bounces once
      if (p < 0.45 && bunchGroupRef.current) {
        bunchGroupRef.current.visible = true;
        let fallY = stageY;
        if (p < 0.25) {
          const fp = p / 0.25;
          fallY = stageY + 1.65 * (1 - fp * fp);
        } else {
          const bp = (p - 0.25) / 0.2;
          fallY = stageY + Math.sin(bp * Math.PI) * 0.34 * (1 - bp * 0.5);
        }
        const fadeScale = p > 0.35 ? 1 - (p - 0.35) / 0.1 : 1;
        bunchGroupRef.current.position.set(centerX, fallY, 0);
        bunchGroupRef.current.rotation.set(p * 0.6, p * 1.4, 0);
        bunchGroupRef.current.scale.setScalar((isMobile ? 0.8 : 0.92) * Math.max(0.01, fadeScale));
      }

      // Phase B (0.38 -> 1.0): halves split apart + juice particles burst
      if (p >= 0.35 && splitGroupRef.current && halfARef.current && halfBRef.current) {
        splitGroupRef.current.visible = true;
        splitGroupRef.current.position.set(centerX, stageY, 0);
        const sp = clamp01((p - 0.38) / 0.42);
        const ease = 1 - Math.pow(1 - sp, 3);
        halfARef.current.position.set(-0.18 - ease * 0.62, Math.sin(ease * Math.PI) * 0.16, 0);
        halfARef.current.rotation.set(0.15, 0.35, ease * 0.55);
        halfBRef.current.position.set(0.18 + ease * 0.62, Math.sin(ease * Math.PI) * 0.16, 0);
        halfBRef.current.rotation.set(-0.15, -0.35, -ease * 0.55);

        if (juiceMeshRef.current && p > 0.42 && p < 0.96) {
          juiceMeshRef.current.visible = true;
          const jp = clamp01((p - 0.42) / 0.5);
          juiceDirs.forEach((d, idx) => {
            dummy.position.set(
              centerX + d.dx * jp * 1.25,
              stageY + d.dy * jp * 1.15 - jp * jp * 0.65,
              d.dz * jp
            );
            const s = d.s * Math.sin(jp * Math.PI) * 1.3;
            dummy.scale.setScalar(Math.max(0.001, s));
            dummy.updateMatrix();
            juiceMeshRef.current.setMatrixAt(idx, dummy.matrix);
          });
          juiceMeshRef.current.instanceMatrix.needsUpdate = true;
        }
      }
      return;
    }

    // ---------------- SCENE 3: SPICES ----------------
    if (active === 'spices') {
      const p = clamp01(scrollStore.spices);
      // Slow camera orbit around the cut pieces & spices
      const orbitAngle = (p - 0.5) * 0.65;
      camera.position.lerp(
        new THREE.Vector3(Math.sin(orbitAngle) * 1.4, 0.85, Math.cos(orbitAngle) * (baseZ - 0.4)),
        0.1
      );
      camera.lookAt(0, -0.35, 0);

      // Center cut hog plum halves resting
      if (splitGroupRef.current && halfARef.current && halfBRef.current) {
        splitGroupRef.current.visible = true;
        splitGroupRef.current.position.set(0, -0.42, 0);
        halfARef.current.position.set(-0.42, 0, 0.08);
        halfARef.current.rotation.set(0.25, 0.3, 0.35);
        halfBRef.current.position.set(0.42, 0, -0.08);
        halfBRef.current.rotation.set(-0.2, -0.3, -0.35);
      }

      // Instanced spice heaps & falling oil drop
      if (spiceGroupRef.current) {
        spiceGroupRef.current.visible = true;
        SPICE_CLUSTERS.forEach((cluster, cIdx) => {
          const mesh = spiceMeshesRef.current[cIdx];
          if (!mesh) return;
          const localP = clamp01((p - cluster.startAt) / 0.25);
          const fallY = 1.8 * (1 - bounceOut(localP));
          mesh.visible = localP > 0.01;
          spiceGrainOffsets.forEach((off, gIdx) => {
            dummy.position.set(
              cluster.target[0] + off[0],
              cluster.target[1] + off[1] + fallY,
              cluster.target[2] + off[2]
            );
            dummy.scale.setScalar(localP > 0 ? 0.045 : 0.001);
            dummy.updateMatrix();
            mesh.setMatrixAt(gIdx, dummy.matrix);
          });
          mesh.instanceMatrix.needsUpdate = true;
        });

        if (oilDropRef.current) {
          const op = clamp01((p - 0.72) / 0.22);
          oilDropRef.current.visible = op > 0.01;
          oilDropRef.current.position.set(0, 1.75 - bounceOut(op) * 1.75, 0.78);
          oilDropRef.current.scale.set(0.18, 0.26, 0.18);
        }
      }
      return;
    }

    // ---------------- SCENE 4: ORDER ----------------
    if (active === 'order' && orderGroupRef.current) {
      orderGroupRef.current.visible = true;
      const targetX = isMobile ? 0 : -1.35;
      const targetY = isMobile ? 0.65 : -0.2;

      camera.position.lerp(new THREE.Vector3(0, 0.75, baseZ + 0.2), 0.1);
      camera.lookAt(targetX * 0.45, targetY - 0.15, 0);

      // Gentle interactive pointer tilt when hovering in the Order scene
      orderGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        orderGroupRef.current.rotation.y,
        state.pointer.x * 0.22,
        0.08
      );
      orderGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        orderGroupRef.current.rotation.x,
        -state.pointer.y * 0.12,
        0.08
      );

      const sizeScale =
        order.selectedSize === '250g' ? 0.84 : order.selectedSize === '1kg' ? 1.12 : 0.98;

      const mixElapsed = (performance.now() - order.mixStartedAt) / 1000;
      const mixAnim = order.placed ? 1 : clamp01(mixElapsed / 1.15);

      const placeElapsed = order.placed ? (performance.now() - order.placedAt) / 1000 : 0;
      const pourP = order.placed ? clamp01(placeElapsed / 1.45) : 0;

      // Steel Bowl + Cut Pieces
      if (bowlGroupRef.current && bowlPiecesRef.current) {
        bowlGroupRef.current.visible = pourP < 0.88;
        bowlGroupRef.current.position.set(
          targetX - pourP * 0.75,
          targetY + pourP * 0.45,
          0
        );
        bowlGroupRef.current.rotation.z = -pourP * 0.65;
        bowlGroupRef.current.scale.setScalar(sizeScale * (1 - pourP * 0.2));

        // Piece count scales with 250g / 500g / 1kg
        const count = getPieceCountForSize(order.selectedSize);
        bowlPiecesRef.current.count = count;

        // Swirl spin while mixing
        const swirlSpin = mixAnim > 0 && mixAnim < 1 ? mixAnim * Math.PI * 2.2 : 0;
        bowlPieceSeeds.slice(0, count).forEach((seed, idx) => {
          const ang = seed.angle + swirlSpin;
          dummy.position.set(
            Math.cos(ang) * seed.r,
            seed.y + (mixAnim > 0 && mixAnim < 1 ? Math.sin(mixAnim * Math.PI) * 0.18 : 0),
            Math.sin(ang) * seed.r
          );
          dummy.rotation.set(seed.rx + swirlSpin, seed.ry, 0);
          dummy.scale.setScalar(seed.scale);
          dummy.updateMatrix();
          bowlPiecesRef.current.setMatrixAt(idx, dummy.matrix);
        });
        bowlPiecesRef.current.instanceMatrix.needsUpdate = true;

        // Lerp piece color smoothly from green-yellow to deep red
        if (bowlPiecesMatRef.current) {
          bowlPiecesMatRef.current.color.copy(GREEN_COLOR).lerp(RED_COLOR, mixAnim);
        }

        // Flying spice particles into bowl during mix animation
        if (orderSpicesRef.current) {
          const spVisible = !order.placed && mixAnim > 0.02 && mixAnim < 0.75;
          orderSpicesRef.current.visible = spVisible;
          if (spVisible) {
            const sp = clamp01(mixAnim / 0.7);
            spiceGrainOffsets.slice(0, 16).forEach((off, idx) => {
              dummy.position.set(
                off[0] * 3.5 * (1 - sp),
                1.4 * (1 - sp) + off[1],
                off[2] * 3.5 * (1 - sp)
              );
              dummy.scale.setScalar(0.055 * (1 - sp * 0.5));
              dummy.updateMatrix();
              orderSpicesRef.current.setMatrixAt(idx, dummy.matrix);
            });
            orderSpicesRef.current.instanceMatrix.needsUpdate = true;
          }
        }
      }

      // Glass Jar (appears & fills from bottom up when "Place order" is clicked)
      if (jarGroupRef.current && jarFillRef.current && jarLidRef.current) {
        jarGroupRef.current.visible = order.placed;
        if (order.placed) {
          const slideP = clamp01(placeElapsed / 0.45);
          jarGroupRef.current.position.set(
            targetX + (1 - slideP) * 1.4,
            targetY - 0.1,
            0.25
          );
          jarGroupRef.current.scale.setScalar(sizeScale * 0.95);

          // Jar fills from bottom up
          const fillP = clamp01((placeElapsed - 0.3) / 0.7);
          const safeFill = Math.max(0.02, fillP);
          jarFillRef.current.scale.set(1, safeFill, 1);
          jarFillRef.current.position.y = -0.86 + safeFill * 0.64;

          // Red lid drops with a bounce
          const lidP = clamp01((placeElapsed - 0.95) / 0.45);
          jarLidRef.current.visible = lidP > 0.01;
          jarLidRef.current.position.y = 1.05 + (1 - bounceOut(lidP)) * 1.1;
        }
      }
    }
  });

  return (
    <group ref={worldRef}>
      {/* Lighting & Studio HDR Reflections */}
      <ambientLight intensity={0.65} color="#FFF3DF" />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFF8EC" />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#F59E0B" />

      <EnvErrorBoundary>
        <Environment preset="sunset" />
      </EnvErrorBoundary>

      <ContactShadows
        frames={1}
        position={[0, -1.55, 0]}
        opacity={0.36}
        scale={9}
        blur={2.4}
        far={4}
      />

      {/* Scene 1 & 2: Bunch of 3D Hog Plums */}
      <group ref={bunchGroupRef}>
        {BUNCH_OFFSETS.map((pos, idx) => (
          <group key={idx} position={pos} rotation={[0.1 * idx, 0.3 * idx, 0.08 * (idx - 2)]}>
            <HogPlumWhole scale={0.95} />
          </group>
        ))}
      </group>

      {/* Scene 2 & 3: Splitting Halves + Juice Particles */}
      <group ref={splitGroupRef}>
        <group ref={halfARef}>
          <HogPlumHalf showSeed scale={1.15} />
        </group>
        <group ref={halfBRef}>
          <HogPlumHalf showSeed={false} scale={1.15} />
        </group>
      </group>

      <instancedMesh ref={juiceMeshRef} args={[null, null, 16]}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshPhysicalMaterial color="#B4E33D" transmission={0.55} roughness={0.08} />
      </instancedMesh>

      {/* Scene 3: Instanced Spice Heaps + Oil Drop */}
      <group ref={spiceGroupRef}>
        {SPICE_CLUSTERS.map((cluster, idx) => (
          <instancedMesh
            key={cluster.color}
            ref={(el) => {
              spiceMeshesRef.current[idx] = el;
            }}
            args={[null, null, 24]}
          >
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={cluster.color} roughness={0.75} />
          </instancedMesh>
        ))}

        <mesh ref={oilDropRef}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial
            color="#E8A317"
            transmission={0.5}
            thickness={0.4}
            roughness={0.05}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Scene 4: Steel Bowl + Instanced Cut Pieces + Glass Jar + Red Lid */}
      <group ref={orderGroupRef}>
        <group ref={bowlGroupRef}>
          <SteelBowl scale={1} />
          <instancedMesh ref={bowlPiecesRef} args={[null, null, 28]}>
            <dodecahedronGeometry args={[1, 1]} />
            <meshPhysicalMaterial
              ref={bowlPiecesMatRef}
              color="#95C13A"
              roughness={0.32}
              clearcoat={0.45}
            />
          </instancedMesh>
          <instancedMesh ref={orderSpicesRef} args={[null, null, 16]}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#C23B2B" roughness={0.7} />
          </instancedMesh>
        </group>

        <group ref={jarGroupRef}>
          {/* Inner rising crimson pickle fill */}
          <mesh ref={jarFillRef} position={[0, -0.84, 0]}>
            <cylinderGeometry args={[0.76, 0.78, 1.32, 32]} />
            <meshPhysicalMaterial color="#9E2216" roughness={0.35} clearcoat={0.4} />
          </mesh>
          <GlassJarBody scale={1} />
          <group ref={jarLidRef} position={[0, 1.05, 0]}>
            <JarRedLid scale={1} />
          </group>
        </group>
      </group>
    </group>
  );
}
