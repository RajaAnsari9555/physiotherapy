"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, useGLTF } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

/** Loads the scene, rotates it to face the camera, and centres it at the origin. */
function SceneModel({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF("/body.glb");

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.rotation.set(0, -Math.PI / 2, 0);
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const scale = 1 / (Math.max(size.x, size.y, size.z) || 1);
    clone.scale.multiplyScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return clone;
  }, [scene]);

  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  useEffect(() => {
    readyRef.current();
  }, []);

  return <primitive object={normalizedScene} />;
}

const BASE_YAW = 0.06; // facing the viewer at rest
const SCROLL_YAW = -0.4; // gentle turn across the hero scroll

function SceneRig({
  progress,
  onReady,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  onReady: () => void;
  reducedMotion: boolean;
}) {
  const turntable = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  const baseDist = useRef(4);

  // Fit the whole scene in the stage for any aspect ratio
  useEffect(() => {
    const aspect = Math.max(0.45, size.width / Math.max(1, size.height));
    baseDist.current =
      size.width < 768 ? Math.max(4.2, 3.2 / aspect) : Math.max(3.7, 2.8 / aspect);
    camera.position.set(0, 0.12, baseDist.current);
    camera.lookAt(0, 0, 0);
  }, [camera, size.width, size.height]);

  useFrame((state, delta) => {
    const group = turntable.current;
    if (!group) return;
    if (reducedMotion) {
      group.rotation.set(0, BASE_YAW, 0);
      return;
    }
    const k = Math.min(1, delta * 4);
    const p = progress.get();

    // Scroll drives the turn; the pointer adds a gentle parallax
    const targetYaw = BASE_YAW + p * SCROLL_YAW + state.pointer.x * 0.12;
    const targetPitch = -state.pointer.y * 0.04;
    group.rotation.y += (targetYaw - group.rotation.y) * k;
    group.rotation.x += (targetPitch - group.rotation.x) * k;
    group.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.012;

    // Ease the camera slightly closer while scrolling — always centred
    const targetZ = baseDist.current * (1 - p * 0.12);
    camera.position.z += (targetZ - camera.position.z) * k;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 5]} intensity={2.0} color="#f7f5f0" />
      <directionalLight position={[-5, 3, -4]} intensity={1.25} color="#a8dccf" />
      <pointLight position={[-2.5, 1, 3]} intensity={4} color="#a8dccf" distance={9} />
      <pointLight position={[2.5, 0.5, -2.5]} intensity={2.5} color="#0f5c5a" distance={9} />

      <group ref={turntable} rotation={[0, BASE_YAW, 0]}>
        <group scale={2.25}>
          <Suspense fallback={null}>
            <SceneModel onReady={onReady} />
          </Suspense>
        </group>
      </group>

      <ContactShadows
        position={[0, -1.03, 0]}
        opacity={0.7}
        scale={4.8}
        blur={2.4}
        far={2.5}
        color="#000000"
      />
    </>
  );
}

export default function HeroBodyCanvas({
  progress,
  onReady,
  isVisible,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  onReady: () => void;
  reducedMotion: boolean;
  isVisible: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isVisible ? "always" : "never"}
      camera={{ position: [0, 0.12, 4], fov: 35, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
        });
      }}
      className="h-full w-full"
    >
      <SceneRig progress={progress} onReady={onReady} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

useGLTF.preload("/body.glb");
