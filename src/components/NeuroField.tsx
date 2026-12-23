"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Shape generators — each returns `count` xyz triplets               */
/* ------------------------------------------------------------------ */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Loose spherical dust cloud. */
function makeCloud(count: number, rand: () => number) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 2.2 + rand() * 2.6;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    out[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    out[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
    out[i * 3 + 2] = r * Math.cos(phi);
  }
  return out;
}

/** Figure-eight "gait loop" tube — the cycle of repeated steps. */
function makeGaitLoop(count: number, rand: () => number) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const t = rand() * Math.PI * 2;
    // Lemniscate of Gerono, stretched horizontally
    const cx = Math.cos(t) * 1.75;
    const cy = Math.sin(2 * t) * 0.62;
    const cz = Math.sin(t) * 0.45;
    // Tube thickness with denser core
    const tubeR = 0.06 + Math.pow(rand(), 2.2) * 0.26;
    const a = rand() * Math.PI * 2;
    out[i * 3] = cx + Math.cos(a) * tubeR * 0.6;
    out[i * 3 + 1] = cy + Math.sin(a) * tubeR;
    out[i * 3 + 2] = cz + Math.cos(a + 1.3) * tubeR;
  }
  return out;
}

/** Latitude / longitude sensor sphere with orbiting data rings. */
function makeSensorSphere(count: number, rand: () => number) {
  const out = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const shell = Math.floor(count * 0.72);
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number;
    if (i < shell) {
      const yy = 1 - (i / (shell - 1)) * 2;
      const radius = Math.sqrt(1 - yy * yy);
      const theta = golden * i;
      const r = 1.25 + (rand() - 0.5) * 0.04;
      x = Math.cos(theta) * radius * r;
      y = yy * r;
      z = Math.sin(theta) * radius * r;
    } else {
      // Two tilted rings around the sphere
      const ring = i % 2;
      const t = rand() * Math.PI * 2;
      const r = 1.75 + (rand() - 0.5) * 0.08;
      const tilt = ring ? 0.45 : -0.7;
      const px = Math.cos(t) * r;
      const pz = Math.sin(t) * r;
      x = px;
      y = pz * Math.sin(tilt);
      z = pz * Math.cos(tilt);
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** Two folded hemispheres + cerebellum + brainstem. */
function makeBrain(count: number, rand: () => number) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const pick = rand();
    let x: number, y: number, z: number;
    if (pick < 0.86) {
      // Cerebrum hemispheres
      const side = rand() < 0.5 ? -1 : 1;
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      let sx = Math.sin(v) * Math.cos(u);
      let sy = Math.cos(v);
      let sz = Math.sin(v) * Math.sin(u);
      // Gyri folds
      const fold =
        1 +
        0.07 * Math.sin(sx * 11 + sy * 7) * Math.cos(sz * 9 - sy * 5) +
        0.04 * Math.sin(sz * 17 + sx * 4);
      // Flatten the medial wall
      if (sx * side < 0) sx *= 0.35;
      sx *= fold;
      sy *= fold;
      sz *= fold;
      const inner = 0.9 + rand() * 0.1;
      x = (sx * 0.78 + side * 0.82) * inner;
      y = sy * 0.95 * inner + 0.15;
      z = sz * 1.32 * inner;
      // Flatten the base
      if (y < -0.45) y = -0.45 + (y + 0.45) * 0.4;
    } else if (pick < 0.95) {
      // Cerebellum
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      x = Math.sin(v) * Math.cos(u) * 0.85;
      y = Math.cos(v) * 0.34 - 0.72;
      z = Math.sin(v) * Math.sin(u) * 0.5 - 0.72;
    } else {
      // Brainstem
      const t = rand();
      const a = rand() * Math.PI * 2;
      const r = 0.17 * (1 - t * 0.3);
      x = Math.cos(a) * r;
      y = -0.45 - t * 1.05;
      z = Math.sin(a) * r - 0.25 - t * 0.2;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Shaders                                                            */
/* ------------------------------------------------------------------ */

const vertexShader = /* glsl */ `
  attribute vec3 aShapeA;
  attribute vec3 aShapeB;
  attribute vec3 aShapeC;
  attribute float aRand;

  uniform float uM1;
  uniform float uM2;
  uniform float uM3;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  varying float vRand;
  varying float vPulse;
  varying float vDepth;

  float stagger(float m) {
    // Particles morph at slightly different moments for an organic flow
    return smoothstep(0.0, 1.0, clamp(m * 1.6 - aRand * 0.6, 0.0, 1.0));
  }

  void main() {
    vec3 p = mix(position, aShapeA, stagger(uM1));
    p = mix(p, aShapeB, stagger(uM2));
    p = mix(p, aShapeC, stagger(uM3));

    // Gentle breathing drift
    float t = uTime * 0.6;
    p += 0.018 * vec3(
      sin(t + aRand * 31.0),
      cos(t * 1.1 + aRand * 17.0),
      sin(t * 0.9 + aRand * 11.0)
    );

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // Synapse firing: a few particles flash brightly in sequence
    float wave = sin(uTime * 1.7 + aRand * 60.0);
    vPulse = pow(max(wave, 0.0), 18.0);

    float size = uSize * (0.55 + aRand * 0.9) * (1.0 + vPulse * 1.8);
    gl_PointSize = size * uPixelRatio / -mv.z;

    vRand = aRand;
    vDepth = clamp((-mv.z - 3.0) / 6.0, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHot;

  varying float vRand;
  varying float vPulse;
  varying float vDepth;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    float core = smoothstep(0.18, 0.0, d);

    vec3 col = mix(uColorA, uColorB, vRand);
    col = mix(col, uColorHot, vPulse);

    float alpha = (soft * 0.55 + core * 0.6) * (1.0 - vDepth * 0.65);
    alpha *= 0.75 + vPulse;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ------------------------------------------------------------------ */
/* Scene                                                              */
/* ------------------------------------------------------------------ */

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function ParticleBrain({
  progress,
  count,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  count: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const smooth = useRef({ m1: 0, m2: 0, m3: 0, rot: 0 });
  const { gl, pointer } = useThree();

  const geometry = useMemo(() => {
    const rand = mulberry32(7);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(makeCloud(count, rand), 3));
    g.setAttribute("aShapeA", new THREE.BufferAttribute(makeGaitLoop(count, rand), 3));
    g.setAttribute("aShapeB", new THREE.BufferAttribute(makeSensorSphere(count, rand), 3));
    g.setAttribute("aShapeC", new THREE.BufferAttribute(makeBrain(count, rand), 3));
    const r = new Float32Array(count);
    for (let i = 0; i < count; i++) r[i] = rand();
    g.setAttribute("aRand", new THREE.BufferAttribute(r, 1));
    return g;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uM1: { value: 0 },
      uM2: { value: 0 },
      uM3: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: { value: 1 },
      uColorA: { value: new THREE.Color("#a8dccf") },
      uColorB: { value: new THREE.Color("#1d8f8a") },
      uColorHot: { value: new THREE.Color("#ffffff") },
    }),
    []
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    const group = groupRef.current;
    if (!mat || !group) return;
    const dt = Math.min(delta, 0.05);

    const p = reducedMotion ? 1 : progress.get();
    // Scroll → morph targets (see NeuroSection for the stage timeline)
    const t1 = clamp01((p - 0.08) / 0.2);
    const t2 = clamp01((p - 0.44) / 0.12);
    const t3 = clamp01((p - 0.69) / 0.12);

    const s = smooth.current;
    const k = reducedMotion ? 1 : Math.min(1, dt * 4);
    s.m1 += (t1 - s.m1) * k;
    s.m2 += (t2 - s.m2) * k;
    s.m3 += (t3 - s.m3) * k;

    mat.uniforms.uM1.value = s.m1;
    mat.uniforms.uM2.value = s.m2;
    mat.uniforms.uM3.value = s.m3;
    mat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    mat.uniforms.uPixelRatio.value = gl.getPixelRatio();

    if (!reducedMotion) {
      // Slow spin plus scroll-linked rotation and pointer parallax
      s.rot += dt * 0.12;
      const targetY = s.rot + p * Math.PI * 1.2 + pointer.x * 0.35;
      group.rotation.y += (targetY - group.rotation.y) * Math.min(1, dt * 3);
      const targetX = -pointer.y * 0.2 + 0.12;
      group.rotation.x += (targetX - group.rotation.x) * Math.min(1, dt * 3);
    } else {
      group.rotation.set(0.12, -0.6, 0);
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function ResponsiveCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    // Pull back on narrow / portrait canvases so the shapes never clip
    camera.position.set(0, 0, aspect < 0.8 ? 8.4 : aspect < 1.2 ? 7 : 6);
    camera.lookAt(0, 0, 0);
  }, [camera, size.width, size.height]);
  return null;
}

export default function NeuroField({
  progress,
  active,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  active: boolean;
  reducedMotion: boolean;
}) {
  const count = useMemo(() => {
    if (typeof window === "undefined") return 6000;
    return window.innerWidth < 768 ? 3800 : 7000;
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      camera={{ position: [0, 0, 6], fov: 45, near: 0.1, far: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
      aria-hidden="true"
    >
      <ResponsiveCamera />
      <ParticleBrain progress={progress} count={count} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
