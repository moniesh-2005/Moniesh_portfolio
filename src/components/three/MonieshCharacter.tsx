import {
  Component,
  ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { dampNumber, dampVec3 } from '@/src/animations/springKinematics';
import { CharacterRigProps, ProceduralMonieshRig } from './ProceduralMonieshRig';

export const HERO_CHARACTER_GLB_URL = '/assets/models/moniesh-character.glb';

export interface MonieshCharacterProps extends CharacterRigProps {
  /**
   * Path or URL to the rigged GLB cartoon character.
   * Uses AnimationMixer + SkeletonUtils cloning + additive bone-based tracking.
   */
  glbUrl?: string;
  /**
   * Full-Hero normalized pointer ref ({ x, y } in [-1, 1], +y up).
   * Enables continuous head/neck/chest/eye tracking even when hovering HTML UI.
   */
  pointerRef?: React.MutableRefObject<{ x: number; y: number }>;
  /**
   * Disables cursor tracking and pauses continuous mixer playback when true.
   */
  reducedMotion?: boolean;
  /**
   * Disables cursor-follow rotation on touch-only viewports while keeping idle alive.
   */
  pointerTrackingEnabled?: boolean;
  /**
   * Optional external trigger counter (e.g. keyboard activation) to trigger greeting.
   */
  interactNonce?: number;
}

const _additiveEuler = new THREE.Euler(0, 0, 0, 'YXZ');
const _additiveQuat = new THREE.Quaternion();

interface BoneRigHandles {
  chestBone: THREE.Object3D | null;
  neckBone: THREE.Object3D | null;
  headBone: THREE.Object3D | null;
  leftEye: THREE.Object3D | null;
  rightEye: THREE.Object3D | null;
}

class GlbErrorBoundary extends Component<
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

function GlbMonieshRig({
  glbUrl,
  isMobile,
  isTablet,
  scrollProgressRef,
  pointerRef,
  reducedMotion = false,
  pointerTrackingEnabled = true,
  interactNonce = 0,
  onInteract,
}: MonieshCharacterProps & { glbUrl: string }) {
  const { scene, animations } = useGLTF(glbUrl);
  const rootRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const idleActionRef = useRef<THREE.AnimationAction | null>(null);
  const greetingActionRef = useRef<THREE.AnimationAction | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const prevNonceRef = useRef(interactNonce);

  // Smooth damped additive tracking state (zero allocation inside useFrame)
  const chestSmoothRef = useRef({ yaw: 0, pitch: 0 });
  const neckSmoothRef = useRef({ yaw: 0, pitch: 0 });
  const headSmoothRef = useRef({ yaw: 0, pitch: 0 });
  const eyeSmoothRef = useRef({ yaw: 0, pitch: 0 });

  // SkeletonUtils.clone preserves SkinnedMesh bone bindings cleanly
  const clonedScene = useMemo(() => SkeletonUtils.clone(scene), [scene]);

  const boneRig = useMemo<BoneRigHandles>(() => {
    const handles: BoneRigHandles = {
      chestBone: null,
      neckBone: null,
      headBone: null,
      leftEye: null,
      rightEye: null,
    };

    clonedScene.traverse((obj) => {
      const name = obj.name.toLowerCase();
      if (!handles.chestBone && (name === 'chest' || name.includes('spine2'))) {
        handles.chestBone = obj;
      }
      if (!handles.neckBone && (name === 'neck' || name.includes('mixamorigneck'))) {
        handles.neckBone = obj;
      }
      if (!handles.headBone && (name === 'head' || name.includes('mixamorighead'))) {
        handles.headBone = obj;
      }
      if (!handles.leftEye && (name === 'lefteye' || name === 'eye_l')) {
        handles.leftEye = obj;
      }
      if (!handles.rightEye && (name === 'righteye' || name === 'eye_r')) {
        handles.rightEye = obj;
      }

      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
          obj.frustumCulled = false;
        }
      }
    });

    return handles;
  }, [clonedScene]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered]);

  // Set up AnimationMixer with continuous Idle + blended one-shot Greeting
  useEffect(() => {
    const mixer = new THREE.AnimationMixer(clonedScene);
    mixerRef.current = mixer;

    const idleClip =
      THREE.AnimationClip.findByName(animations, 'Idle') ?? animations[0] ?? null;
    const greetingClip =
      THREE.AnimationClip.findByName(animations, 'Greeting') ?? animations[1] ?? null;

    if (idleClip) {
      const idleAction = mixer.clipAction(idleClip);
      idleAction.setLoop(THREE.LoopRepeat, Infinity);
      idleAction.enabled = true;
      idleAction.setEffectiveWeight(1);
      idleAction.play();
      idleActionRef.current = idleAction;
    }

    if (greetingClip) {
      const greetingAction = mixer.clipAction(greetingClip);
      greetingAction.setLoop(THREE.LoopOnce, 1);
      greetingAction.clampWhenFinished = false;
      greetingActionRef.current = greetingAction;
    }

    // Evaluate first frame immediately for natural seated rest posture
    mixer.update(0.016);

    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      mixer.stopAllAction();
      mixer.uncacheRoot(clonedScene);
      mixerRef.current = null;
      idleActionRef.current = null;
      greetingActionRef.current = null;
    };
  }, [animations, clonedScene]);

  const triggerGreeting = useCallback(() => {
    onInteract?.();

    const greetingAction = greetingActionRef.current;
    if (!greetingAction || reducedMotion) return;

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    // Keep Idle playing continuously and blend Greeting smoothly in/out on top
    greetingAction.reset();
    greetingAction.enabled = true;
    greetingAction.setEffectiveTimeScale(1);
    greetingAction.setEffectiveWeight(1);
    greetingAction.fadeIn(0.22).play();

    const clipDuration = greetingAction.getClip().duration;
    const fadeOutDelayMs = Math.max(450, (clipDuration - 0.5) * 1000);
    fadeTimerRef.current = window.setTimeout(() => {
      greetingAction.fadeOut(0.45);
      fadeTimerRef.current = null;
    }, fadeOutDelayMs);
  }, [onInteract, reducedMotion]);

  useEffect(() => {
    if (interactNonce !== prevNonceRef.current) {
      prevNonceRef.current = interactNonce;
      triggerGreeting();
    }
  }, [interactNonce, triggerGreeting]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgressRef.current;

    // 1. Responsive stage placement & subtle hover scale for the 3D video-portrait bust
    const baseX = isMobile ? 0 : isTablet ? 1.25 : 1.62;
    const baseY = (isMobile ? -0.95 : -0.32) + scroll * 0.14;
    const baseZ = isMobile ? 0.2 : isTablet ? 0.35 : 0.45;
    const baseScale = isMobile ? 0.86 : isTablet ? 1.04 : 1.24;
    const baseRotY = isMobile ? 0 : isTablet ? -0.06 : -0.08;

    if (rootRef.current) {
      dampVec3(rootRef.current.position, baseX, baseY, baseZ, 6, dt);

      const targetScale = baseScale * (hovered && !reducedMotion ? 1.025 : 1);
      const nextScale = dampNumber(rootRef.current.scale.x, targetScale, 7, dt);
      rootRef.current.scale.setScalar(nextScale);

      const activePx =
        pointerTrackingEnabled && !reducedMotion
          ? THREE.MathUtils.clamp(pointerRef?.current.x ?? state.pointer.x, -1, 1)
          : 0;
      const targetRootY = baseRotY + activePx * 0.06;
      rootRef.current.rotation.y = dampNumber(
        rootRef.current.rotation.y,
        targetRootY,
        4.5,
        dt,
      );
    }

    // 2. Continuous AnimationMixer playback (breathing & gentle posture sway)
    if (mixerRef.current) {
      mixerRef.current.update(reducedMotion ? 0 : dt);
    }

    // 3. Additive mouse-responsive bone tracking (runs simultaneously on top of mixer pose)
    const rawX = pointerRef?.current.x ?? state.pointer.x;
    const rawY = pointerRef?.current.y ?? state.pointer.y;
    const targetX =
      pointerTrackingEnabled && !reducedMotion
        ? THREE.MathUtils.clamp(rawX, -1, 1)
        : 0;
    const targetY =
      pointerTrackingEnabled && !reducedMotion
        ? THREE.MathUtils.clamp(rawY, -1, 1)
        : 0;

    // Upper body / Chest (slight torso rotation)
    const chest = chestSmoothRef.current;
    chest.yaw = THREE.MathUtils.damp(chest.yaw, targetX * 0.085, 4.5, dt);
    chest.pitch = THREE.MathUtils.damp(chest.pitch, -targetY * 0.045, 4.5, dt);
    if (boneRig.chestBone) {
      _additiveEuler.set(chest.pitch, chest.yaw, chest.yaw * 0.18, 'YXZ');
      _additiveQuat.setFromEuler(_additiveEuler);
      boneRig.chestBone.quaternion.multiply(_additiveQuat);
    }

    // Neck (natural follow-through)
    const neck = neckSmoothRef.current;
    neck.yaw = THREE.MathUtils.damp(neck.yaw, targetX * 0.08, 6.2, dt);
    neck.pitch = THREE.MathUtils.damp(neck.pitch, -targetY * 0.045, 6.2, dt);
    if (boneRig.neckBone) {
      _additiveEuler.set(neck.pitch, neck.yaw, 0, 'YXZ');
      _additiveQuat.setFromEuler(_additiveEuler);
      boneRig.neckBone.quaternion.multiply(_additiveQuat);
    }

    // Head (expressive subtle 3D head tracking within natural relief angle)
    const head = headSmoothRef.current;
    head.yaw = THREE.MathUtils.damp(head.yaw, targetX * 0.16, 7.5, dt);
    head.pitch = THREE.MathUtils.damp(head.pitch, -targetY * 0.1, 7.5, dt);
    if (boneRig.headBone) {
      _additiveEuler.set(head.pitch, head.yaw, -head.yaw * 0.16, 'YXZ');
      _additiveQuat.setFromEuler(_additiveEuler);
      boneRig.headBone.quaternion.multiply(_additiveQuat);
    }

    // Eyes (crisp damped gaze handle rotation)
    const eye = eyeSmoothRef.current;
    eye.yaw = THREE.MathUtils.damp(eye.yaw, targetX * 0.22, 13.5, dt);
    eye.pitch = THREE.MathUtils.damp(eye.pitch, -targetY * 0.15, 13.5, dt);
    _additiveEuler.set(eye.pitch, eye.yaw, 0, 'YXZ');
    _additiveQuat.setFromEuler(_additiveEuler);
    if (boneRig.leftEye) {
      boneRig.leftEye.quaternion.multiply(_additiveQuat);
    }
    if (boneRig.rightEye) {
      boneRig.rightEye.quaternion.multiply(_additiveQuat);
    }
  });

  return (
    <group
      ref={rootRef}
      position={[
        isMobile ? 0 : isTablet ? 1.25 : 1.62,
        isMobile ? -0.95 : -0.32,
        isMobile ? 0.2 : isTablet ? 0.35 : 0.45,
      ]}
      rotation={[0, isMobile ? 0 : isTablet ? -0.06 : -0.08, 0]}
      scale={isMobile ? 0.86 : isTablet ? 1.04 : 1.24}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        triggerGreeting();
      }}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

/**
 * Interactive 3D MONIESH® developer character.
 * Loads the rigged GLB model with AnimationMixer continuous idle animation,
 * additive bone-based head/neck/chest/eye tracking, and click greeting blend.
 */
export function MonieshCharacter({
  glbUrl = HERO_CHARACTER_GLB_URL,
  pointerRef,
  reducedMotion,
  pointerTrackingEnabled,
  interactNonce,
  ...rigProps
}: MonieshCharacterProps) {
  const fallback = <ProceduralMonieshRig {...rigProps} />;

  if (!glbUrl) {
    return fallback;
  }

  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbMonieshRig
          glbUrl={glbUrl}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          pointerTrackingEnabled={pointerTrackingEnabled}
          interactNonce={interactNonce}
          {...rigProps}
        />
      </Suspense>
    </GlbErrorBoundary>
  );
}

if (typeof window !== 'undefined') {
  useGLTF.preload(HERO_CHARACTER_GLB_URL);
}
