"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls, useGLTF } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { HERO_HOTSPOTS, type BodyHotspot } from "@/data/clinic";

function normalizeAngleDiff(target: number, current: number) {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function BodyMesh({ onReady }: { onReady: () => void }) {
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

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 1 / maxDim;
    clone.scale.multiplyScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return clone;
  }, [scene]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  return <primitive object={normalizedScene} />;
}

function HotspotMarkers({
  activeId,
  onSelect,
  reducedMotion,
}: {
  activeId: string;
  onSelect: (hotspot: BodyHotspot) => void;
  reducedMotion: boolean;
}) {
  return (
    <group>
      {HERO_HOTSPOTS.map((spot) => {
        const isActive = spot.id === activeId;
        return (
          <group key={spot.id} position={spot.position}>
            <mesh>
              <sphereGeometry args={[isActive ? 0.014 : 0.01, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? "#a8dccf" : "#0f5c5a"}
                emissive="#a8dccf"
                emissiveIntensity={isActive ? 0.95 : 0.4}
              />
            </mesh>
            <Html center zIndexRange={[10, 0]}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(spot);
                }}
                aria-label={`Inspect ${spot.area} treatment (${spot.counter})`}
                aria-pressed={isActive}
                className="group relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus:outline-none"
              >
                {!reducedMotion && isActive && (
                  <span
                    aria-hidden="true"
                    className="ping-soft absolute h-7 w-7 rounded-full"
                  />
                )}
                <span
                  className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-120 ${
                    isActive
                      ? "scale-120 border-[#0a0a0a] bg-[#a8dccf] text-[#0a0a0a] shadow-[0_0_18px_rgba(168,220,207,0.85)]"
                      : "border-[#a8dccf] bg-[#0a0a0a]/90 text-[#a8dccf] shadow-md"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>
                <span
                  className={`pointer-events-none absolute left-full ml-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide whitespace-nowrap shadow-md transition-opacity ${
                    isActive
                      ? "bg-[#a8dccf] text-[#0a0a0a] opacity-100"
                      : "bg-[#0a0a0a]/90 text-[#f7f5f0] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {spot.area}
                </span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

function SceneRig({
  activeHotspot,
  selectionTick,
  onSelectHotspot,
  modelReady,
  onReady,
  reducedMotion,
}: {
  activeHotspot: BodyHotspot;
  selectionTick: number;
  onSelectHotspot: (hotspot: BodyHotspot) => void;
  modelReady: boolean;
  onReady: () => void;
  reducedMotion: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const rigGroupRef = useRef<THREE.Group | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const glideTargetRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(selectionTick);
  const { camera, size, gl } = useThree();

  // Dynamically frame the full body inside the stage on desktop and mobile
  useEffect(() => {
    const aspect = Math.max(0.45, size.width / Math.max(1, size.height));
    const isNarrow = size.width < 768;
    const dist = isNarrow
      ? Math.max(4.0, 2.5 / aspect)
      : Math.max(4.0, 3.0 / aspect);
    const targetY = isNarrow ? 0.06 : 0.12;

    camera.position.set(0.25, targetY + 0.14, dist);
    camera.lookAt(0, targetY, 0);

    if (controlsRef.current) {
      controlsRef.current.target.set(0, targetY, 0);
      controlsRef.current.update();
    }
  }, [camera, size.width, size.height]);

  useEffect(() => {
    if (selectionTick !== lastTickRef.current) {
      lastTickRef.current = selectionTick;
      glideTargetRef.current = activeHotspot.targetAzimuth;
    }
  }, [activeHotspot.targetAzimuth, selectionTick]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    const rig = rigGroupRef.current;

    if (rig) {
      if (reducedMotion) {
        rig.position.set(0, 0, 0);
        rig.scale.setScalar(2.25);
      } else {
        const floatY = Math.sin(state.clock.elapsedTime * 1.15) * 0.015;
        rig.position.y = floatY;
        rig.scale.setScalar(2.25);
      }
    }

    if (controls && glideTargetRef.current !== null && !isDragging) {
      const current = controls.getAzimuthalAngle();
      const diff = normalizeAngleDiff(glideTargetRef.current, current);
      if (Math.abs(diff) < 0.02 || reducedMotion) {
        controls.setAzimuthalAngle(glideTargetRef.current);
        glideTargetRef.current = null;
      } else {
        const step = diff * Math.min(1, dt * 5.5);
        controls.setAzimuthalAngle(current + step);
      }
      controls.update();
    }
  });

  useEffect(() => {
    gl.domElement.style.touchAction = "pan-y";
  }, [gl]);

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 5]} intensity={2.0} color="#f7f5f0" />
      <directionalLight position={[-5, 3, -4]} intensity={1.25} color="#a8dccf" />
      <pointLight position={[-2.5, 1, 3]} intensity={4} color="#a8dccf" distance={9} />
      <pointLight position={[2.5, 0.5, -2.5]} intensity={2.5} color="#0f5c5a" distance={9} />

      <group ref={rigGroupRef} scale={2.25} position={[0, 0, 0]}>
        <Suspense fallback={null}>
          <BodyMesh onReady={onReady} />
        </Suspense>
        {modelReady && (
          <HotspotMarkers
            activeId={activeHotspot.id}
            onSelect={onSelectHotspot}
            reducedMotion={reducedMotion}
          />
        )}
      </group>

      <ContactShadows
        position={[0, -1.03, 0]}
        opacity={0.72}
        scale={4.8}
        blur={2.4}
        far={2.5}
        color="#000000"
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.68}
        autoRotate={!reducedMotion && !isDragging && glideTargetRef.current === null}
        autoRotateSpeed={0.7}
        onStart={() => {
          setIsDragging(true);
          glideTargetRef.current = null;
        }}
        onEnd={() => setIsDragging(false)}
      />
    </>
  );
}

export default function HeroBodyCanvas({
  activeHotspot,
  selectionTick,
  onSelectHotspot,
  modelReady,
  onReady,
  isVisible,
  reducedMotion,
}: {
  activeHotspot: BodyHotspot;
  selectionTick: number;
  onSelectHotspot: (hotspot: BodyHotspot) => void;
  modelReady: boolean;
  onReady: () => void;
  reducedMotion: boolean;
  isVisible: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isVisible ? "always" : "never"}
      camera={{ position: [0.25, 0.12, 3.8], fov: 35, near: 0.1, far: 30 }}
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
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <SceneRig
        activeHotspot={activeHotspot}
        selectionTick={selectionTick}
        onSelectHotspot={onSelectHotspot}
        modelReady={modelReady}
        onReady={onReady}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}

useGLTF.preload("/body.glb");
