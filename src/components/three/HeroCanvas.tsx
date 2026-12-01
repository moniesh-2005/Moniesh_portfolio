import { Component, ReactNode, Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { probeWebGLCapabilities } from './proceduralTextures';
import { StudioLighting } from './StudioLighting';
import { CameraRig } from './CameraRig';
import { HERO_CHARACTER_GLB_URL, MonieshCharacter } from './MonieshCharacter';
import { FloatingArtifacts } from './FloatingArtifacts';

interface HeroCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef?: React.MutableRefObject<{ x: number; y: number }>;
  cameraOffset: [number, number, number];
  reducedMotion?: boolean;
  pointerTrackingEnabled?: boolean;
  interactNonce?: number;
  onCharacterInteract?: () => void;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Dynamically loaded React Three Fiber 3D stage for the MONIESH® Hero section.
 */
export default function HeroCanvas({
  scrollProgressRef,
  pointerRef,
  cameraOffset,
  reducedMotion = false,
  pointerTrackingEnabled = true,
  interactNonce = 0,
  onCharacterInteract,
}: HeroCanvasProps) {
  const webglCaps = useMemo(() => probeWebGLCapabilities(), []);
  const isSoftwareGl = webglCaps.isSoftware;
  const [viewportMode, setViewportMode] = useState<'mobile' | 'tablet' | 'desktop'>(
    'desktop',
  );
  const [contextLost, setContextLost] = useState(!webglCaps.supported);

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setViewportMode('mobile');
      } else if (w < 1180) {
        setViewportMode('tablet');
      } else {
        setViewportMode('desktop');
      }
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';

  const fallbackStage = (
    <div className="pointer-events-none absolute inset-0 mx-auto flex w-full max-w-[1360px] items-center justify-center px-5 sm:px-8 lg:px-10 md:justify-end">
      <div className="relative w-full max-w-[460px] md:max-w-[540px] rounded-[24px] sm:rounded-[30px] border border-[#f5fce0]/40 bg-gradient-to-br from-[#eefc9f]/45 via-[#a6d92e]/25 to-[#163a1c]/35 p-2 sm:p-2.5 shadow-[0_28px_72px_-20px_rgba(9,30,14,0.48)] backdrop-blur-md">
        <div className="relative aspect-video w-full overflow-hidden rounded-[17px] sm:rounded-[22px] bg-[#122613]">
          <video
            src="/assets/aistudio/Animate_seated_cartoon_character_ef814492_50a10657.mp4"
            poster="/assets/aistudio/character-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Animated cartoon developer character fallback"
            className="block h-full w-full aspect-video object-cover select-none"
          />
        </div>
      </div>
    </div>
  );

  if (contextLost) {
    return fallbackStage;
  }

  return (
    <div className="absolute inset-0 w-full h-full">
      <WebGLErrorBoundary fallback={fallbackStage}>
        <Canvas
          shadows={!isSoftwareGl}
          dpr={isSoftwareGl ? 1 : [1, 2]}
          camera={{ position: [0, 0.08, 6.45], fov: 37, near: 0.1, far: 45 }}
          gl={{
            antialias: !isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
            failIfMajorPerformanceCaveat: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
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
          <fog attach="fog" args={['#97cb25', 10, 24]} />

          <Suspense fallback={null}>
            <StudioLighting isSoftwareGl={isSoftwareGl} />

            <CameraRig
              scrollProgressRef={scrollProgressRef}
              targetOffset={cameraOffset}
              isMobile={isMobile}
              isTablet={isTablet}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              pointerTrackingEnabled={pointerTrackingEnabled}
            />

            <MonieshCharacter
              glbUrl={HERO_CHARACTER_GLB_URL}
              isMobile={isMobile}
              isTablet={isTablet}
              scrollProgressRef={scrollProgressRef}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              pointerTrackingEnabled={pointerTrackingEnabled}
              interactNonce={interactNonce}
              onInteract={onCharacterInteract}
            />

            <FloatingArtifacts
              isMobile={isMobile}
              scrollProgressRef={scrollProgressRef}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              pointerTrackingEnabled={pointerTrackingEnabled}
            />

            {!isSoftwareGl && (
              <ContactShadows
                position={[
                  isMobile ? 0 : isTablet ? 1.25 : 1.62,
                  isMobile ? -1.96 : -1.66,
                  0.4,
                ]}
                opacity={0.18}
                scale={5.8}
                blur={3.2}
                far={4}
                color="#0d2408"
                resolution={256}
                frames={1}
              />
            )}
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
