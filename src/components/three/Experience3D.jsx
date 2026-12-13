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

// ============================================================================
// EASY-TO-TUNE 3D HERO FRUIT OFFSETS (aligns hog plum bunch to Grandma's hands)
// ============================================================================
const HERO_FRUIT_OFFSET = {
  desktop: { x: 0, y: -0.78, z: 0.45, scale: 0.76 },
  mobile: { x: 0, y: -0.9, z: 0.45, scale: 0.66 },
};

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

// Convert a DOM element's viewport center into world (x, y) on the z = 0 plane
function projectDomToWorld(el, size, camera, outVec) {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const ndcX = (cx / size.width) * 2 - 1;
  const ndcY = -(cy / size.height) * 2 + 1;
  outVec.set(ndcX, ndcY, 0.5).unproject(camera);
  const dir = outVec.sub(camera.position).normalize();
  const distance = -camera.position.z / dir.z;
  outVec.copy(camera.position).add(dir.multiplyScalar(distance));
  return true;
}

// 5 distinct realistic 3D spice groups (smooth spheres, mounds, curved chillies, oil teardrop)
function SpiceSlotSculpture({ id }) {
  const chilliCurve1 = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.28, 0.14, 0.12),
        new THREE.Vector3(-0.14, 0.22, 0.18),
        new THREE.Vector3(0.05, 0.18, 0.22),
      ]),
    []
  );
  const chilliCurve2 = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.28, 0.12, 0.08),
        new THREE.Vector3(0.14, 0.21, 0.16),
        new THREE.Vector3(-0.02, 0.16, 0.24),
      ]),
    []
  );

  const oilDropGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.32),
      new THREE.Vector2(0.18, -0.28),
      new THREE.Vector2(0.26, -0.1),
      new THREE.Vector2(0.18, 0.12),
      new THREE.Vector2(0.05, 0.34),
      new THREE.Vector2(0.0, 0.42),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);

  const grainPositions = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const layer = Math.floor(i / 6);
        const angle = (i * 2.1) % (Math.PI * 2);
        const r = (0.28 - layer * 0.09) * (0.65 + (i % 3) * 0.15);
        return [Math.cos(angle) * r, -0.14 + layer * 0.1, Math.sin(angle) * r];
      }),
    []
  );

  if (id === 'chilli') {
    return (
      <group>
        {/* Smooth red powder mound */}
        <mesh position={[0, -0.12, 0]} scale={[1.25, 0.65, 1.25]}>
          <sphereGeometry args={[0.34, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#B92B1C" roughness={0.92} />
        </mesh>
        {grainPositions.slice(0, 10).map((pos, i) => (
          <mesh key={i} position={[pos[0] * 1.15, pos[1] - 0.02, pos[2] * 1.15]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#A32014" roughness={0.9} />
          </mesh>
        ))}
        {/* 2 curved red chillies */}
        <mesh>
          <tubeGeometry args={[chilliCurve1, 16, 0.055, 10, false]} />
          <meshPhysicalMaterial color="#8F160D" roughness={0.3} clearcoat={0.45} />
        </mesh>
        <mesh>
          <tubeGeometry args={[chilliCurve2, 16, 0.05, 10, false]} />
          <meshPhysicalMaterial color="#9E1B12" roughness={0.3} clearcoat={0.45} />
        </mesh>
      </group>
    );
  }

  if (id === 'mustard') {
    return (
      <group>
        {grainPositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.072, 12, 12]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? '#7A4F10' : '#B87D14'}
              roughness={0.45}
              clearcoat={0.25}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (id === 'turmeric') {
    return (
      <group>
        {/* Smooth golden powder mound */}
        <mesh position={[0, -0.12, 0]} scale={[1.22, 0.68, 1.22]}>
          <sphereGeometry args={[0.34, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#E5A93B" roughness={0.92} />
        </mesh>
        {grainPositions.slice(0, 12).map((pos, i) => (
          <mesh key={i} position={[pos[0] * 1.1, pos[1] - 0.02, pos[2] * 1.1]}>
            <sphereGeometry args={[0.042, 10, 10]} />
            <meshStandardMaterial color="#D4921D" roughness={0.9} />
          </mesh>
        ))}
      </group>
    );
  }

  if (id === 'salt') {
    return (
      <group>
        {/* Smooth white salt mound + rounded translucent crystals */}
        <mesh position={[0, -0.14, 0]} scale={[1.18, 0.6, 1.18]}>
          <sphereGeometry args={[0.32, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshPhysicalMaterial color="#F7F5EE" roughness={0.35} clearcoat={0.2} />
        </mesh>
        {grainPositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.056, 10, 10]} />
            <meshPhysicalMaterial color="#FFFFFF" roughness={0.22} clearcoat={0.5} />
          </mesh>
        ))}
      </group>
    );
  }

  // oil: small glossy golden droplet
  return (
    <mesh geometry={oilDropGeo} position={[0, 0.02, 0]} scale={0.92}>
      <meshPhysicalMaterial
        color="#E8A317"
        transmission={0.48}
        thickness={0.45}
        roughness={0.05}
        clearcoat={1}
      />
    </mesh>
  );
}

export default function Experience3D() {
  const { size, camera } = useThree();
  const isMobile = size.width < 768;

  const worldRef = useRef(null);
  const bunchGroupRef = useRef(null);
  const splitGroupRef = useRef(null);
  const halfARef = useRef(null);
  const halfBRef = useRef(null);
  const juiceMeshRef = useRef(null);

  const spiceSlotRefs = useRef([]);

  const orderGroupRef = useRef(null);
  const bowlGroupRef = useRef(null);
  const bowlPiecesRef = useRef(null);
  const bowlPiecesMatRef = useRef(null);
  const orderSpicesRef = useRef(null);

  const jarGroupRef = useRef(null);
  const jarFillRef = useRef(null);
  const jarLidRef = useRef(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const projVec = useMemo(() => new THREE.Vector3(), []);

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

  const spiceFlyOffsets = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const r = 0.25 + (i % 4) * 0.18;
        return [Math.cos(angle) * r, (i % 3) * 0.15, Math.sin(angle) * r];
      }),
    []
  );

  // Positioned cleanly INSIDE the SteelBowl interior (floor at y = -0.36, rim at y = +0.52)
  const bowlPieceSeeds = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const ring = Math.floor(i / 8);
        const angle = (i * 2.39996) % (Math.PI * 2);
        const radius = 0.14 + (i % 8) * 0.095;
        return {
          r: Math.min(0.86, radius),
          angle,
          y: -0.08 + ring * 0.14 + (i % 2) * 0.04,
          rx: (i * 0.7) % Math.PI,
          ry: (i * 1.1) % Math.PI,
          scale: 0.15 + (i % 3) * 0.028,
        };
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const active = scrollStore.activeScene;
    const order = getOrderSnapshot();

    if (worldRef.current) {
      worldRef.current.visible = active !== 'story';
    }
    if (active === 'story') return;

    const baseZ = isMobile ? 7.6 : 6.0;

    if (bunchGroupRef.current) bunchGroupRef.current.visible = false;
    if (splitGroupRef.current) splitGroupRef.current.visible = false;
    if (juiceMeshRef.current) juiceMeshRef.current.visible = false;
    spiceSlotRefs.current.forEach((el) => {
      if (el) el.visible = false;
    });
    if (orderGroupRef.current) orderGroupRef.current.visible = false;

    // ---------------- SCENE 0: HOME ----------------
    if (active === 'home') {
      camera.position.lerp(new THREE.Vector3(0, 0.2, baseZ), 0.14);
      camera.lookAt(0, -0.25, 0);

      if (bunchGroupRef.current) {
        bunchGroupRef.current.visible = true;
        const cfg = isMobile ? HERO_FRUIT_OFFSET.mobile : HERO_FRUIT_OFFSET.desktop;
        const p = clamp01(scrollStore.home);
        const homeY = cfg.y + Math.sin(t * 1.9) * 0.05 - p * 0.35;
        bunchGroupRef.current.position.set(cfg.x, homeY, cfg.z);
        bunchGroupRef.current.rotation.set(0.08, Math.sin(t * 0.7) * 0.14, Math.cos(t * 0.8) * 0.05);
        bunchGroupRef.current.scale.setScalar(cfg.scale);
      }
      return;
    }

    // ---------------- SCENE 1: FRUIT ----------------
    if (active === 'fruit') {
      const p = clamp01(scrollStore.fruit);
      camera.position.lerp(new THREE.Vector3(isMobile ? 0 : -0.95, 0.05, baseZ - 0.35), 0.14);
      camera.lookAt(isMobile ? 0 : -0.95, -0.15, 0);

      const centerX = isMobile ? 0 : -1.15;
      const stageY = isMobile ? 0.55 : -0.05;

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
        bunchGroupRef.current.scale.setScalar((isMobile ? 0.76 : 0.88) * Math.max(0.01, fadeScale));
      }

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

    // ---------------- SCENE 2: SPICES (aligned directly inside each of the 5 slots above chips) ----------------
    if (active === 'spices') {
      const p = clamp01(scrollStore.spices);
      // Keep camera centered so DOM slot projection remains exact above every name chip
      camera.position.set(0, 0.15, baseZ);
      camera.lookAt(0, 0, 0);

      const slotEls = scrollStore.spiceSlotEls || [];
      spiceSlotRefs.current.forEach((group, idx) => {
        if (!group) return;
        const ok = projectDomToWorld(slotEls[idx], size, camera, projVec);
        if (!ok) {
          group.visible = false;
          return;
        }
        const localP = clamp01((p - idx * 0.14) / 0.25);
        const dropOffset = (1 - bounceOut(localP)) * 1.4;
        group.visible = localP > 0.01;
        group.position.set(projVec.x, projVec.y + dropOffset, 0);
        group.rotation.set(0.22, t * 0.55 + idx * 0.5, 0);
        group.scale.setScalar(isMobile ? 0.78 : 0.92);
      });
      return;
    }

    // ---------------- SCENE 3: ORDER (projected cleanly inside left/top stage column) ----------------
    if (active === 'order' && orderGroupRef.current) {
      camera.position.set(0, 0.45, baseZ + 0.3);
      camera.lookAt(0, 0, 0);

      const ok = projectDomToWorld(scrollStore.orderStageEl, size, camera, projVec);
      if (!ok) {
        orderGroupRef.current.visible = false;
        return;
      }

      orderGroupRef.current.visible = true;
      const targetX = projVec.x;
      const targetY = projVec.y;

      // Slight interactive pointer tilt
      orderGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        orderGroupRef.current.rotation.y,
        state.pointer.x * 0.2,
        0.08
      );
      orderGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        orderGroupRef.current.rotation.x,
        -state.pointer.y * 0.1,
        0.08
      );

      // Fit cleanly inside the sticky/top column without ever touching cards
      const baseScale = isMobile ? 0.62 : 0.78;
      const sizeMult =
        order.selectedSize === '250g' ? 0.88 : order.selectedSize === '1kg' ? 1.08 : 0.98;
      const finalScale = baseScale * sizeMult;

      const mixElapsed = (performance.now() - order.mixStartedAt) / 1000;
      const mixAnim = order.placed ? 1 : clamp01(mixElapsed / 1.15);

      const placeElapsed = order.placed ? (performance.now() - order.placedAt) / 1000 : 0;
      const pourP = order.placed ? clamp01(placeElapsed / 1.4) : 0;

      // Steel Bowl + Cut Hog Plum Pieces inside it
      if (bowlGroupRef.current && bowlPiecesRef.current) {
        bowlGroupRef.current.visible = pourP < 0.86;
        bowlGroupRef.current.position.set(
          targetX - pourP * 0.55,
          targetY - 0.1 + pourP * 0.35,
          0
        );
        // Tilt slightly forward toward camera so cut pieces inside the bowl are clearly visible
        bowlGroupRef.current.rotation.set(0.28, 0, -pourP * 0.6);
        bowlGroupRef.current.scale.setScalar(finalScale * (1 - pourP * 0.18));

        const count = getPieceCountForSize(order.selectedSize);
        bowlPiecesRef.current.count = count;

        const swirlSpin = mixAnim > 0 && mixAnim < 1 ? mixAnim * Math.PI * 2.2 : 0;
        bowlPieceSeeds.slice(0, count).forEach((seed, idx) => {
          const ang = seed.angle + swirlSpin;
          dummy.position.set(
            Math.cos(ang) * seed.r,
            seed.y + (mixAnim > 0 && mixAnim < 1 ? Math.sin(mixAnim * Math.PI) * 0.16 : 0),
            Math.sin(ang) * seed.r
          );
          dummy.rotation.set(seed.rx + swirlSpin, seed.ry, 0);
          dummy.scale.setScalar(seed.scale);
          dummy.updateMatrix();
          bowlPiecesRef.current.setMatrixAt(idx, dummy.matrix);
        });
        bowlPiecesRef.current.instanceMatrix.needsUpdate = true;

        if (bowlPiecesMatRef.current) {
          bowlPiecesMatRef.current.color.copy(GREEN_COLOR).lerp(RED_COLOR, mixAnim);
        }

        if (orderSpicesRef.current) {
          const spVisible = !order.placed && mixAnim > 0.02 && mixAnim < 0.75;
          orderSpicesRef.current.visible = spVisible;
          if (spVisible) {
            const sp = clamp01(mixAnim / 0.7);
            spiceFlyOffsets.forEach((off, idx) => {
              dummy.position.set(
                off[0] * 3.0 * (1 - sp),
                1.3 * (1 - sp) + off[1],
                off[2] * 3.0 * (1 - sp)
              );
              dummy.scale.setScalar(0.05 * (1 - sp * 0.45));
              dummy.updateMatrix();
              orderSpicesRef.current.setMatrixAt(idx, dummy.matrix);
            });
            orderSpicesRef.current.instanceMatrix.needsUpdate = true;
          }
        }
      }

      // Glass Jar (appears & fills from bottom up -> lid drops with bounce)
      if (jarGroupRef.current && jarFillRef.current && jarLidRef.current) {
        jarGroupRef.current.visible = order.placed;
        if (order.placed) {
          const slideP = clamp01(placeElapsed / 0.45);
          jarGroupRef.current.position.set(
            targetX + (1 - slideP) * 1.1,
            targetY - 0.05,
            0.25
          );
          jarGroupRef.current.scale.setScalar(finalScale * 0.96);

          const fillP = clamp01((placeElapsed - 0.3) / 0.7);
          const safeFill = Math.max(0.02, fillP);
          jarFillRef.current.scale.set(1, safeFill, 1);
          jarFillRef.current.position.y = -0.84 + safeFill * 0.64;

          const lidP = clamp01((placeElapsed - 0.95) / 0.45);
          jarLidRef.current.visible = lidP > 0.01;
          jarLidRef.current.position.y = 1.05 + (1 - bounceOut(lidP)) * 1.0;
        }
      }
    }
  });

  return (
    <group ref={worldRef}>
      <ambientLight intensity={0.65} color="#FFF3DF" />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFF8EC" />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#F59E0B" />

      <EnvErrorBoundary>
        <Environment preset="sunset" />
      </EnvErrorBoundary>

      <ContactShadows
        frames={1}
        position={[0, -1.55, 0]}
        opacity={0.34}
        scale={9}
        blur={2.4}
        far={4}
      />

      {/* Scene 0 & 1: Bunch of 3D Hog Plums */}
      <group ref={bunchGroupRef}>
        {BUNCH_OFFSETS.map((pos, idx) => (
          <group key={idx} position={pos} rotation={[0.1 * idx, 0.3 * idx, 0.08 * (idx - 2)]}>
            <HogPlumWhole scale={0.95} />
          </group>
        ))}
      </group>

      {/* Scene 1: Splitting Halves + Juice Particles */}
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

      {/* Scene 2: 5 Labeled Spice Slots (3D objects strictly above name chips) */}
      <group>
        {['chilli', 'mustard', 'turmeric', 'salt', 'oil'].map((id, idx) => (
          <group
            key={id}
            ref={(el) => {
              spiceSlotRefs.current[idx] = el;
            }}
          >
            <SpiceSlotSculpture id={id} />
          </group>
        ))}
      </group>

      {/* Scene 3: Steel Bowl + Instanced Cut Pieces + Glass Jar + Red Lid */}
      <group ref={orderGroupRef}>
        <group ref={bowlGroupRef}>
          <SteelBowl scale={1} />
          <instancedMesh ref={bowlPiecesRef} args={[null, null, 28]}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshPhysicalMaterial
              ref={bowlPiecesMatRef}
              color="#95C13A"
              roughness={0.3}
              clearcoat={0.45}
            />
          </instancedMesh>
          <instancedMesh ref={orderSpicesRef} args={[null, null, 16]}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshStandardMaterial color="#C23B2B" roughness={0.75} />
          </instancedMesh>
        </group>

        <group ref={jarGroupRef}>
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
