import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import {
  dampNumber,
  dampVec3,
  orbitalFloat,
} from '@/src/animations/springKinematics';

interface FloatingArtifactsProps {
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef?: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion?: boolean;
  pointerTrackingEnabled?: boolean;
}

interface ArtifactNodeProps {
  basePosition: [number, number, number];
  parallaxDepth: number;
  phase: number;
  speed?: number;
  amplitude?: number;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef?: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion?: boolean;
  pointerTrackingEnabled?: boolean;
  children: React.ReactNode;
}

function createCodeGlyphTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = 'rgba(240, 252, 224, 0.94)';
    ctx.font = '800 94px "Space Grotesk", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('</>', size * 0.5, size * 0.52);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createGearGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const teeth = 8;
  const outerR = 0.21;
  const innerR = 0.155;
  const steps = teeth * 4;

  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const phase = i % 4;
    const r = phase === 1 || phase === 2 ? outerR : innerR;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.068, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function ArtifactNode({
  basePosition,
  parallaxDepth,
  phase,
  speed = 0.65,
  amplitude = 0.09,
  scrollProgressRef,
  pointerRef,
  reducedMotion = false,
  pointerTrackingEnabled = true,
  children,
}: ArtifactNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.1);
    const activePointer =
      pointerTrackingEnabled && !reducedMotion
        ? pointerRef?.current ?? state.pointer
        : { x: 0, y: 0 };
    const px = activePointer.x;
    const py = activePointer.y;
    const scroll = reducedMotion ? 0 : scrollProgressRef.current;

    const motion = orbitalFloat(t, phase, speed, amplitude);

    if (groupRef.current) {
      const targetX = basePosition[0] + px * parallaxDepth;
      const targetY =
        basePosition[1] +
        motion.y +
        py * parallaxDepth * 0.65 +
        scroll * parallaxDepth * 0.55;
      const targetZ = basePosition[2] - scroll * 0.25;

      dampVec3(groupRef.current.position, targetX, targetY, targetZ, 3.8, dt);

      groupRef.current.rotation.x = motion.rotX + py * 0.18;
      groupRef.current.rotation.y = motion.rotY + px * 0.25;
      groupRef.current.rotation.z = motion.rotZ;

      const s = dampNumber(
        groupRef.current.scale.x,
        hovered && !reducedMotion ? 1.1 : 1.0,
        8,
        dt,
      );
      groupRef.current.scale.setScalar(s);
    }
  });

  return (
    <group
      ref={groupRef}
      position={basePosition}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {children}
    </group>
  );
}

/**
 * Floating 3D studio artifacts inspired directly by the reference character video:
 * orbital </> code badge, brushed 3D gear cog, crystal glass sphere, and torus ring.
 */
export function FloatingArtifacts({
  isMobile,
  scrollProgressRef,
  pointerRef,
  reducedMotion = false,
  pointerTrackingEnabled = true,
}: FloatingArtifactsProps) {
  const codeTex = useMemo(() => createCodeGlyphTexture(), []);
  const gearGeo = useMemo(() => createGearGeometry(), []);

  useEffect(() => {
    return () => {
      codeTex.dispose();
      gearGeo.dispose();
    };
  }, [codeTex, gearGeo]);

  return (
    <group>
      {/* 1. Video-inspired Orbital </> Code Badge (upper-right) */}
      <ArtifactNode
        basePosition={isMobile ? [1.35, 1.45, -1.9] : [3.48, 1.45, -1.65]}
        parallaxDepth={0.34}
        phase={0.6}
        speed={0.55}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        pointerTrackingEnabled={pointerTrackingEnabled}
      >
        <group rotation={[0.08, -0.22, -0.06]}>
          <RoundedBox args={[0.52, 0.44, 0.08]} radius={0.11} smoothness={4} castShadow>
            <meshPhysicalMaterial
              color="#2c5334"
              roughness={0.22}
              metalness={0.12}
              clearcoat={0.85}
              clearcoatRoughness={0.14}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.044]}>
            <planeGeometry args={[0.42, 0.36]} />
            <meshBasicMaterial map={codeTex} transparent />
          </mesh>
          <mesh rotation={[Math.PI / 2.6, 0.45, 0.15]}>
            <torusGeometry args={[0.42, 0.016, 12, 48]} />
            <meshPhysicalMaterial
              color="#c8ecd1"
              roughness={0.18}
              metalness={0.3}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2.9, -0.35, 0.25]}>
            <torusGeometry args={[0.37, 0.013, 12, 44]} />
            <meshPhysicalMaterial
              color="#e4f7cf"
              roughness={0.2}
              metalness={0.25}
              transparent
              opacity={0.68}
            />
          </mesh>
          <mesh position={[0.28, -0.24, 0.14]} castShadow>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial color="#d4b88c" roughness={0.22} metalness={0.8} />
          </mesh>
        </group>
      </ArtifactNode>

      {/* 2. Brushed Warm-Titanium Mechanical Gear Cog (upper-center depth) */}
      <ArtifactNode
        basePosition={isMobile ? [-1.25, 1.25, -1.75] : [-0.15, 1.56, -1.72]}
        parallaxDepth={0.28}
        phase={2.4}
        speed={0.6}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        pointerTrackingEnabled={pointerTrackingEnabled}
      >
        <mesh geometry={gearGeo} rotation={[0.25, 0.35, 0.18]} castShadow>
          <meshStandardMaterial color="#cbb79b" roughness={0.3} metalness={0.68} />
        </mesh>
      </ArtifactNode>

      {/* 3. Crystal Frosted Glass Bubble + Minimal Orbit Ring (lower-right/center accent) */}
      {!isMobile && (
        <ArtifactNode
          basePosition={[0.02, -0.92, -1.45]}
          parallaxDepth={0.24}
          phase={4.1}
          speed={0.5}
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          pointerTrackingEnabled={pointerTrackingEnabled}
        >
          <group>
            <mesh castShadow>
              <sphereGeometry args={[0.21, 28, 28]} />
              <meshPhysicalMaterial
                color="#e5f7d4"
                roughness={0.08}
                metalness={0.05}
                transmission={0.78}
                thickness={0.45}
                ior={1.38}
                clearcoat={1}
                clearcoatRoughness={0.04}
              />
            </mesh>
            <mesh position={[-0.36, 0.36, -0.2]} rotation={[0.5, 0.8, 0.2]} castShadow>
              <boxGeometry args={[0.1, 0.1, 0.1]} />
              <meshStandardMaterial color="#d9c6b0" roughness={0.35} metalness={0.2} />
            </mesh>
          </group>
        </ArtifactNode>
      )}
    </group>
  );
}
