import { Component, ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { probeWebGLCapabilities } from '@/src/components/three/proceduralTextures';
import { dampVec3 } from '@/src/animations/springKinematics';

interface DecorativeSculpturesProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

class AboutWebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function DecorativeSculptures({
  isMobile,
  reducedMotion,
}: DecorativeSculpturesProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.1);
    const t = state.clock.getElapsedTime();
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (clusterRef.current) {
      dampVec3(clusterRef.current.position, px * 0.25, py * 0.18, 0, 3.2, dt);
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.14 + py * 0.2;
      knotRef.current.rotation.y = t * 0.22 + px * 0.25;
    }

    if (prismRef.current) {
      prismRef.current.rotation.y = -t * 0.18 + px * 0.2;
      prismRef.current.rotation.z = t * 0.11;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = 0.65 + Math.sin(t * 0.35) * 0.14;
      ringRef.current.rotation.z = t * 0.12;
    }
  });

  return (
    <group ref={clusterRef}>
      {/* Upper-right brushed warm-stone titanium torus knot */}
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={reducedMotion ? 0 : 0.22}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <mesh
          ref={knotRef}
          position={isMobile ? [1.35, 1.5, -1.6] : [2.85, 1.35, -1.4]}
          scale={isMobile ? 0.42 : 0.68}
        >
          <torusKnotGeometry args={[0.72, 0.21, 96, 20]} />
          <meshStandardMaterial
            color="#D8D0C2"
            roughness={0.3}
            metalness={0.55}
          />
        </mesh>
      </Float>

      {/* Mid-left deep obsidian faceted polyhedron */}
      <Float
        speed={reducedMotion ? 0 : 1.0}
        rotationIntensity={reducedMotion ? 0 : 0.28}
        floatIntensity={reducedMotion ? 0 : 0.3}
      >
        <mesh
          ref={prismRef}
          position={isMobile ? [-1.35, -0.45, -1.9] : [-3.1, -0.25, -1.7]}
          scale={isMobile ? 0.5 : 0.78}
        >
          <icosahedronGeometry args={[0.75, 0]} />
          <meshPhysicalMaterial
            color="#262626"
            roughness={0.24}
            metalness={0.35}
            clearcoat={0.75}
            clearcoatRoughness={0.2}
          />
        </mesh>
      </Float>

      {/* Lower-right restrained racing-red orbital ring */}
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.28}
      >
        <mesh
          ref={ringRef}
          position={isMobile ? [1.2, -1.6, -2.0] : [2.6, -1.55, -1.8]}
          scale={isMobile ? 0.5 : 0.72}
        >
          <torusGeometry args={[0.92, 0.085, 20, 64]} />
          <meshStandardMaterial
            color="#C52D2D"
            roughness={0.32}
            metalness={0.55}
          />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Subtle, lazy-loaded 3D ambient sculpture canvas backing the About Me section.
 */
export default function AboutCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglCaps = useMemo(() => probeWebGLCapabilities(), []);
  const isSoftwareGl = webglCaps.isSoftware;
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [contextLost, setContextLost] = useState(!webglCaps.supported);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current || !webglCaps.supported) return;
    if (typeof IntersectionObserver === 'undefined') {
      setHasEnteredViewport(true);
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
        if (visible) {
          setHasEnteredViewport(true);
        }
      },
      { rootMargin: '320px 0px' },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [webglCaps.supported]);

  if (contextLost) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
    >
      {hasEnteredViewport && (
        <AboutWebGLErrorBoundary>
          <Canvas
            frameloop={isInView && !reducedMotion ? 'always' : 'demand'}
            dpr={isSoftwareGl ? 1 : [1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 38, near: 0.1, far: 30 }}
            gl={{
              antialias: !isSoftwareGl,
              alpha: true,
              powerPreference: 'high-performance',
              failIfMajorPerformanceCaveat: false,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.0,
            }}
            onCreated={({ gl }) => {
              const dom = gl.domElement;
              dom.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
              dom.addEventListener('webglcontextrestored', () => {
                setContextLost(false);
              });
            }}
          >
            <ambientLight intensity={0.42} color="#D8D0C2" />
            <directionalLight position={[4, 5, 4]} intensity={1.35} color="#F5F3EF" />
            <directionalLight position={[-4, -3, 2]} intensity={0.55} color="#C52D2D" />

            <Suspense fallback={null}>
              {!isSoftwareGl && (
                <Environment resolution={128} frames={1}>
                  <Lightformer
                    form="rect"
                    intensity={2.1}
                    color="#F5F3EF"
                    scale={[6, 4, 1]}
                    position={[4, 4, 4]}
                    target={[0, 0, 0]}
                  />
                  <Lightformer
                    form="rect"
                    intensity={1.1}
                    color="#D8D0C2"
                    scale={[5, 5, 1]}
                    position={[-4, -2, 2]}
                    target={[0, 0, 0]}
                  />
                </Environment>
              )}
              <DecorativeSculptures isMobile={isMobile} reducedMotion={reducedMotion} />
            </Suspense>
          </Canvas>
        </AboutWebGLErrorBoundary>
      )}
    </div>
  );
}
