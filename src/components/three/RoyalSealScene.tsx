"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface RoyalSceneProps {
  prefersReducedMotion: boolean;
}

interface DeviceCapabilities {
  isLowEnd: boolean;
  maxDpr: number;
  particleCount: number;
}

function detectCapabilities(): DeviceCapabilities {
  if (typeof window === "undefined") {
    return { isLowEnd: false, maxDpr: 1.5, particleCount: 280 };
  }

  const dpr = window.devicePixelRatio || 1;
  const cores =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number"
      ? navigator.hardwareConcurrency
      : 4;

  const isLowEnd = cores <= 4 || (dpr <= 1.25 && cores < 8);
  const maxDpr = isLowEnd ? Math.min(dpr, 1.35) : Math.min(dpr, 2);

  return {
    isLowEnd,
    maxDpr,
    particleCount: isLowEnd ? 180 : 480,
  };
}

interface ParallaxInput {
  x: number;
  y: number;
}

/**
 * Fine GPU-instanced golden sunlight & diya shimmer motes drifting gently
 * across the sunlit Haldi courtyard with subtle tilt/pointer parallax.
 */
function SunlitGoldSparks({
  count,
  prefersReducedMotion,
  parallaxRef,
}: {
  count: number;
  prefersReducedMotion: boolean;
  parallaxRef: React.MutableRefObject<ParallaxInput>;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  const { geometry, material, identityMatrix } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1);

    const offsets = new Float32Array(count * 3);
    const params = new Float32Array(count * 4);

    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      offsets[i * 3 + 0] = (nextRand() - 0.5) * 9.8;
      offsets[i * 3 + 1] = (nextRand() - 0.5) * 8.8;
      offsets[i * 3 + 2] = (nextRand() - 0.5) * 4.5 - 0.4;

      params[i * 4 + 0] = nextRand() * Math.PI * 2;
      params[i * 4 + 1] = 0.08 + nextRand() * 0.16;
      params[i * 4 + 2] = 0.018 + Math.pow(nextRand(), 2.4) * 0.042;
      params[i * 4 + 3] = nextRand();
    }

    geo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 3));
    geo.setAttribute("aParams", new THREE.InstancedBufferAttribute(params, 4));

    const shaderMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMotionScale: { value: prefersReducedMotion ? 0 : 1 },
        uParallax: { value: new THREE.Vector2(0, 0) },
        uGold: { value: new THREE.Color("#C9921A") },
        uMarigold: { value: new THREE.Color("#F5A623") },
        uEmerald: { value: new THREE.Color("#1E7A4C") },
      },
      vertexShader: `
        attribute vec3 aOffset;
        attribute vec4 aParams;

        uniform float uTime;
        uniform float uMotionScale;
        uniform vec2 uParallax;

        varying vec2 vUv;
        varying float vKind;
        varying float vShimmer;

        void main() {
          vUv = uv;
          vKind = aParams.w;

          float phase = aParams.x;
          float speed = aParams.y;
          float pScale = aParams.z;

          float span = 8.8;
          float yTravel = mod((aOffset.y + 4.4) + uTime * speed * uMotionScale, span) - 4.4;

          float swayX = sin(uTime * 0.45 * uMotionScale + phase) * 0.22 * uMotionScale;
          float swayZ = cos(uTime * 0.35 * uMotionScale + phase * 1.2) * 0.12 * uMotionScale;

          float depthFactor = clamp((aOffset.z + 2.8) / 4.8, 0.2, 1.0);
          vec3 worldPos = vec3(
            aOffset.x + swayX + uParallax.x * 0.34 * depthFactor * uMotionScale,
            yTravel + uParallax.y * 0.24 * depthFactor * uMotionScale,
            aOffset.z + swayZ
          );

          vShimmer = 0.45 + 0.55 * sin(uTime * 1.8 * uMotionScale + phase * 2.3);
          float edgeFade = smoothstep(-4.4, -3.0, yTravel) * (1.0 - smoothstep(3.0, 4.4, yTravel));
          vShimmer *= edgeFade;

          vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
          mvPosition.xy += position.xy * pScale;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vKind;
        varying float vShimmer;

        uniform vec3 uGold;
        uniform vec3 uMarigold;
        uniform vec3 uEmerald;

        void main() {
          float dist = distance(vUv, vec2(0.5)) * 2.0;
          float glow = pow(max(0.0, 1.0 - dist), 2.8);
          float alpha = glow * 0.48 * vShimmer;
          if (alpha < 0.008) discard;

          vec3 col = mix(uGold, uMarigold, smoothstep(0.0, 0.8, vKind));
          if (vKind > 0.86) {
            col = uEmerald;
            alpha *= 0.65;
          }
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    return {
      geometry: geo,
      material: shaderMat,
      identityMatrix: new THREE.Matrix4(),
    };
  }, [count, prefersReducedMotion]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      mesh.setMatrixAt(i, identityMatrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, identityMatrix]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const mat = shaderRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = clock.getElapsedTime();
    mat.uniforms.uMotionScale.value = prefersReducedMotion ? 0 : 1;
    mat.uniforms.uParallax.value.set(
      parallaxRef.current.x,
      parallaxRef.current.y
    );
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, count]}
      frustumCulled={false}
    >
      <primitive ref={shaderRef} object={material} attach="material" />
    </instancedMesh>
  );
}

function SceneContents({ prefersReducedMotion }: RoyalSceneProps) {
  const capabilities = useMemo(() => detectCapabilities(), []);
  const targetParallaxRef = useRef<ParallaxInput>({ x: 0, y: 0 });
  const smoothParallaxRef = useRef<ParallaxInput>({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) {
      targetParallaxRef.current = { x: 0, y: 0 };
      smoothParallaxRef.current = { x: 0, y: 0 };
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      targetParallaxRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetParallaxRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = THREE.MathUtils.clamp(e.gamma / 32, -1, 1);
      const ny = THREE.MathUtils.clamp((e.beta - 35) / 35, -1, 1);
      targetParallaxRef.current.x = nx;
      targetParallaxRef.current.y = -ny;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onDeviceOrientation, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onDeviceOrientation);
    };
  }, [prefersReducedMotion]);

  useFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const lerpFactor = 1 - Math.exp(-3.0 * Math.min(delta, 0.1));
    smoothParallaxRef.current.x = THREE.MathUtils.lerp(
      smoothParallaxRef.current.x,
      targetParallaxRef.current.x,
      lerpFactor
    );
    smoothParallaxRef.current.y = THREE.MathUtils.lerp(
      smoothParallaxRef.current.y,
      targetParallaxRef.current.y,
      lerpFactor
    );
  });

  return (
    <SunlitGoldSparks
      count={capabilities.particleCount}
      prefersReducedMotion={prefersReducedMotion}
      parallaxRef={smoothParallaxRef}
    />
  );
}

export default function RoyalSealScene({
  prefersReducedMotion,
}: RoyalSceneProps) {
  const capabilities = useMemo(() => detectCapabilities(), []);

  return (
    <Canvas
      dpr={[1, capabilities.maxDpr]}
      camera={{ position: [0, 0, 5.2], fov: 44, near: 0.1, far: 30 }}
      gl={{
        antialias: !capabilities.isLowEnd,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <SceneContents prefersReducedMotion={prefersReducedMotion} />
    </Canvas>
  );
}
