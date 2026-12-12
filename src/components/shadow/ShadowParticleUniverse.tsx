'use client';

import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from 'motion/react';
import { ShadowParticleCanvas } from './ShadowParticleCanvas';
import { type ShadowSectionIndex, useShadowStore } from './useShadowStore';

/**
 * Pose anchors in ShadowSpirit2D normalized image space [-1, 1] x [-1, 1]
 * (1344x756 artwork, +Y is up).
 */
const POSE_DATA: Record<
  ShadowSectionIndex,
  {
    face: [number, number];
    leftHand: [number, number];
    rightHand: [number, number];
  }
> = {
  0: { face: [0.055, 0.255], leftHand: [-0.62, -0.22], rightHand: [0.64, -0.22] },
  1: { face: [-0.075, 0.345], leftHand: [-0.46, 0.04], rightHand: [0.38, -0.42] },
  2: { face: [0.02, 0.27], leftHand: [-0.56, -0.20], rightHand: [0.58, 0.14] },
  3: { face: [0.062, 0.252], leftHand: [-0.60, -0.02], rightHand: [0.60, -0.02] },
  4: { face: [0.075, 0.348], leftHand: [-0.30, -0.48], rightHand: [0.60, 0.18] },
  5: { face: [0.02, 0.27], leftHand: [-0.32, -0.34], rightHand: [0.32, -0.34] },
  6: { face: [0.055, 0.255], leftHand: [-0.60, -0.18], rightHand: [0.62, -0.18] },
};

/**
 * Computes the exact viewport NDC center and half-extents of the ShadowSpirit2D
 * 16:9 illustration container so facial exclusion & body particles stay locked
 * to the artwork across all desktop, tablet, and mobile viewports.
 */
function computeSpiritNdcBox(vw: number, vh: number): {
  cx: number;
  cy: number;
  hw: number;
  hh: number;
} {
  let boxW = 604;
  let boxH = 340;
  let centerYpx = 64 + boxH * 0.5;

  if (vw >= 1280) {
    boxW = 1208;
    boxH = 680;
    centerYpx = vh * 0.5 + 12;
  } else if (vw >= 1024) {
    boxW = 1102;
    boxH = 620;
    centerYpx = vh * 0.5 + 12;
  } else if (vw >= 640) {
    boxW = 746;
    boxH = 420;
    centerYpx = 64 + boxH * 0.5;
  }

  const clampedW = Math.min(boxW, vw * 1.15);
  const aspect = 16 / 9;
  const renderW = Math.min(clampedW, boxH * aspect);
  const renderH = renderW / aspect;

  return {
    cx: 0,
    cy: 1 - (centerYpx / Math.max(vh, 1)) * 2,
    hw: renderW / Math.max(vw, 1),
    hh: renderH / Math.max(vh, 1),
  };
}

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uPointerSpeed;
  uniform float uPointerActive;
  uniform float uScroll;
  uniform float uBurst;
  uniform float uIntensity;
  uniform vec2 uSpiritCenter;
  uniform vec2 uSpiritHalf;
  uniform vec2 uFaceCenter;
  uniform vec2 uLeftHand;
  uniform vec2 uRightHand;

  attribute float aSize;
  attribute float aSeed;
  attribute float aSeed2;
  attribute float aSeed3;
  attribute float aKind; // 0 = warm-white dust, 1 = pale-grey, 2 = dark crimson, 3 = rich crimson, 4 = subtle orb, 5 = brighter red ember
  attribute float aZone; // 0 = ambient universe, 1 = hair & tips, 2 = neck & shoulders, 3 = chest & torso, 4 = arms & forearms, 5 = outer smoky edges

  varying float vAlpha;
  varying float vKind;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vKind = aKind;

    // Strict facial exclusion ellipse in character-normalized image space
    vec2 faceRadii = vec2(0.145, 0.225);

    if (aZone < 0.5) {
      // Ambient 3D generative universe
      vec3 pos = position;
      float t = uTime * (0.14 + aSeed * 0.12);
      float n1 = noise(pos.xy * 0.52 + vec2(t * 0.15, -t * 0.11));
      float n2 = noise(pos.xy * 0.52 + vec2(-t * 0.12, t * 0.16) + 19.7);
      float angle = n1 * 6.2831853 + uScroll * 1.0;

      pos.xy *= 1.0 + sin(uTime * 0.25 + aSeed * 6.28) * 0.03;
      pos.x += cos(angle) * 0.16 + sin(t * 0.32 + aSeed * 10.0) * 0.06;
      pos.y += sin(angle) * 0.14 + cos(t * 0.30 + aSeed * 8.0) * 0.05;
      pos.z += (n2 - 0.5) * 0.58;

      float distC = length(pos.xy);
      float orbit = 0.05 * sin(uTime * 0.18 + distC * 1.1) / (0.6 + distC);
      pos.xy += vec2(-pos.y, pos.x) * orbit;

      vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
      vec4 clipPos = projectionMatrix * mvPos;
      vec2 ndc = clipPos.xy / max(clipPos.w, 0.001);

      float localEnergy = 0.0;
      if (uPointerActive > 0.5) {
        vec2 delta = ndc - uPointer;
        float dist = length(delta * vec2(1.45, 1.0));
        if (dist < 0.45 && dist > 0.001) {
          float falloff = smoothstep(0.45, 0.0, dist);
          vec2 nDir = normalize(delta);
          vec2 tangent = vec2(-nDir.y, nDir.x);
          mvPos.xy += nDir * falloff * 0.065 + tangent * falloff * 0.075 + uPointerVel * falloff * 0.72;
          localEnergy = falloff * 0.22;
        }
      }

      gl_Position = projectionMatrix * mvPos;
      vec2 finalNdc = gl_Position.xy / max(gl_Position.w, 0.001);
      vec2 spiritPos = (finalNdc - uSpiritCenter) / max(uSpiritHalf, vec2(0.001));
      float faceDist = length((spiritPos - uFaceCenter) / faceRadii);
      float faceMask = smoothstep(1.06, 1.24, faceDist);

      float perspectiveScale = clamp(4.2 / max(-mvPos.z, 1.2), 0.45, 2.1);
      gl_PointSize = aSize * uPixelRatio * perspectiveScale;

      float baseAlpha = aKind > 3.5 && aKind < 4.5
        ? (0.12 + localEnergy * 0.30)
        : (aKind > 1.5 ? 0.38 : 0.28);
      vAlpha = min(0.90, (baseAlpha + localEnergy * 0.25)) * faceMask * uIntensity;
      return;
    }

    // Organic, noise-driven Shadow Spirit particle distribution in character-normalized image space
    float life = fract(uTime * (0.085 + aSeed * 0.085) + aSeed2 * 9.17);
    vec2 origin = vec2(0.0);
    vec2 baseDrift = vec2(0.0);

    if (aZone < 1.5) {
      // Hair & flowing hair tips (richer organic clusters around crown and left/right curls)
      float ang = -0.38 + aSeed2 * 3.90;
      float rad = 0.16 + pow(aSeed, 0.80) * 0.34;
      float curlSkew = sin(ang * 2.4 + aSeed3 * 4.0) * 0.065;
      origin = uFaceCenter + vec2(cos(ang) * rad * 1.06 + curlSkew, sin(ang) * rad * 1.14 + 0.05);
      baseDrift = vec2(cos(ang) * 0.12 - 0.03, 0.09 + sin(ang) * 0.06);
    } else if (aZone < 2.5) {
      // Neck sides & shoulder contours
      float side = aSeed2 < 0.5 ? -1.0 : 1.0;
      float tAlong = fract(aSeed2 * 2.0);
      origin = vec2(
        side * (0.08 + tAlong * 0.31 + (aSeed3 - 0.5) * 0.07),
        0.03 - tAlong * 0.13 + (aSeed - 0.5) * 0.09
      );
      baseDrift = vec2(side * 0.08, 0.065);
    } else if (aZone < 3.5) {
      // Upper chest & torso / smoky cloak (varied organic density)
      float yNorm = pow(aSeed, 0.90);
      float halfWidth = mix(0.48, 0.25, yNorm);
      float xCluster = (aSeed2 - 0.5) * 2.0 * halfWidth + (aSeed3 - 0.5) * 0.08;
      origin = vec2(xCluster, -0.94 + yNorm * 0.96);
      baseDrift = vec2(sign(xCluster + 0.001) * 0.055, 0.095);
    } else if (aZone < 4.5) {
      // Arms, forearms & hands
      bool isLeft = aSeed2 < 0.5;
      float side = isLeft ? -1.0 : 1.0;
      vec2 shoulder = vec2(side * 0.23, -0.09);
      vec2 hand = isLeft ? uLeftHand : uRightHand;
      float tLimb = fract(aSeed2 * 2.0);
      vec2 arcDrop = vec2(0.0, -0.08 * sin(tLimb * 3.14159));
      origin = mix(shoulder, hand, tLimb) + arcDrop + vec2((aSeed - 0.5) * 0.10, (aSeed3 - 0.5) * 0.10);
      baseDrift = normalize(hand - shoulder) * (0.095 + uBurst * 0.16) + vec2(0.0, 0.05);
    } else {
      // Smoky edges & outer extensions breaking apart from silhouette
      float side = aSeed2 < 0.5 ? -1.0 : 1.0;
      origin = vec2(
        side * (0.24 + aSeed * 0.38),
        -0.86 + fract(aSeed3 * 3.1) * 1.22
      );
      baseDrift = vec2(side * (0.11 + aSeed * 0.11), 0.11 + aSeed3 * 0.07);
    }

    // Irregular noise-based clustering & fluid smoke turbulence
    float tFlow = uTime * 0.16;
    float nA = noise(origin * 4.8 + vec2(tFlow, -tFlow * 0.7) + aSeed3 * 11.0);
    float nB = noise(origin * 4.8 + vec2(-tFlow * 0.8, tFlow * 1.1) + 23.4 + aSeed * 7.0);
    float turbAngle = nA * 6.2831853;
    vec2 swirl = vec2(cos(turbAngle), sin(turbAngle)) * (0.03 + 0.07 * life);

    // Some particles stay close/embedded in the smoke; others naturally detach & drift away
    float detach = aSeed3 > 0.55 ? 1.65 : 0.45;
    vec2 ip = origin + baseDrift * (life * detach) + swirl + vec2((nB - 0.5) * 0.04, (nA - 0.5) * 0.04);

    // Subtle cluster density variation around selected emission areas
    float clusterDensity = noise(origin * 3.8 + vec2(3.1, 7.4));
    float densityKeep = smoothstep(0.14, 0.76, clusterDensity + aSeed3 * 0.48);

    vec2 ndcPos = uSpiritCenter + ip * uSpiritHalf;

    // Gentle cursor disturbance
    float localEnergy = 0.0;
    if (uPointerActive > 0.5) {
      vec2 delta = ndcPos - uPointer;
      float dist = length(delta * vec2(1.4, 1.0));
      if (dist < 0.36 && dist > 0.001) {
        float falloff = smoothstep(0.36, 0.0, dist);
        vec2 nDir = normalize(delta);
        vec2 tangent = vec2(-nDir.y, nDir.x);
        ndcPos += nDir * falloff * 0.026 + tangent * falloff * 0.032 + uPointerVel * falloff * 0.24;
        localEnergy = falloff * 0.22;
      }
    }

    // Strict facial exclusion mask after all motion & pointer offsets
    vec2 finalSpiritPos = (ndcPos - uSpiritCenter) / max(uSpiritHalf, vec2(0.001));
    float faceDist = length((finalSpiritPos - uFaceCenter) / faceRadii);
    float faceMask = smoothstep(1.04, 1.20, faceDist);

    gl_Position = vec4(ndcPos, 0.0, 1.0);

    float scaleFactor = clamp(uSpiritHalf.y * 1.45, 0.55, 1.35);
    gl_PointSize = aSize * uPixelRatio * scaleFactor * (1.0 + localEnergy * 0.35);

    float lifeAlpha = smoothstep(0.0, 0.12, life) * smoothstep(1.0, 0.62, life);
    float shimmer = 0.72 + 0.28 * sin(uTime * (1.2 + aSeed * 1.7) + aSeed2 * 11.0);
    float brightClusterBoost = aKind > 4.5 && clusterDensity > 0.52 ? 1.18 : 1.0;

    vAlpha = min(0.96, (0.84 * lifeAlpha * shimmer * densityKeep * brightClusterBoost + localEnergy * 0.24)) * faceMask * uIntensity;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;
  varying float vKind;

  void main() {
    if (vAlpha <= 0.01) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = (vKind > 3.5 && vKind < 4.5)
      ? smoothstep(0.5, 0.0, d) * smoothstep(0.5, 0.0, d)
      : smoothstep(0.5, 0.08, d);

    vec3 color;
    if (vKind < 0.5) {
      color = vec3(0.92, 0.90, 0.88);
    } else if (vKind < 1.5) {
      color = vec3(0.64, 0.66, 0.70);
    } else if (vKind < 2.5) {
      // Deep dark crimson
      color = vec3(0.76, 0.06, 0.12);
    } else if (vKind < 3.5) {
      // Rich crimson
      color = vec3(0.94, 0.11, 0.18);
    } else if (vKind < 4.5) {
      // Subtle atmospheric orb
      color = vec3(0.94, 0.92, 0.90);
    } else {
      // Occasional brighter red ember
      color = vec3(1.0, 0.20, 0.26);
    }

    gl_FragColor = vec4(color, vAlpha * soft);
  }
`;

function ParticleFieldPoints({
  activeSection,
  scrollProgress,
  isMobile,
  intensity,
}: {
  activeSection: ShadowSectionIndex;
  scrollProgress: number;
  isMobile: boolean;
  intensity: number;
}) {
  const { gl, size } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, speed: 0, active: 0 });
  const burstRef = useRef(0);
  const lastSectionRef = useRef(activeSection);

  useEffect(() => {
    if (lastSectionRef.current !== activeSection) {
      lastSectionRef.current = activeSection;
      burstRef.current = 1.0;
    }
  }, [activeSection]);

  useEffect(() => {
    const update = (clientX: number, clientY: number) => {
      const nx = (clientX / window.innerWidth) * 2 - 1;
      const ny = -(clientY / window.innerHeight) * 2 + 1;
      const p = pointerRef.current;
      p.vx = nx - p.x;
      p.vy = ny - p.y;
      p.speed = Math.hypot(p.vx, p.vy);
      p.x = nx;
      p.y = ny;
      p.active = 1;
    };

    const onPointerMove = (e: PointerEvent) => update(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) update(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onLeave = () => {
      pointerRef.current.active = 0;
      pointerRef.current.speed = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const geometry = useMemo(() => {
    const cloudCount = isMobile ? 1400 : 4200;
    const bodyCount = isMobile ? 1500 : 4600;
    const total = cloudCount + bodyCount;

    const positions = new Float32Array(total * 3);
    const sizes = new Float32Array(total);
    const seeds = new Float32Array(total);
    const seeds2 = new Float32Array(total);
    const seeds3 = new Float32Array(total);
    const kinds = new Float32Array(total);
    const zones = new Float32Array(total);

    for (let i = 0; i < total; i++) {
      const i3 = i * 3;
      const s0 = seededUnit(i + 1);
      const s1 = seededUnit(i * 3 + 7);
      const s2 = seededUnit(i * 5 + 13);
      const s3 = seededUnit(i * 7 + 19);
      const s4 = seededUnit(i * 11 + 29);

      seeds[i] = s0;
      seeds2[i] = s2;
      seeds3[i] = s3;

      if (i < cloudCount) {
        const r = Math.pow(s1, 0.65) * 4.8;
        const theta = s2 * Math.PI * 2;
        positions[i3] = Math.cos(theta) * r;
        positions[i3 + 1] = Math.sin(theta) * r * 0.62;
        positions[i3 + 2] = -3.8 + s3 * 4.6;

        if (s4 < 0.012) {
          kinds[i] = 4;
          sizes[i] = 8.0 + s0 * 10.0;
        } else if (s4 < 0.16) {
          kinds[i] = 2;
          sizes[i] = 1.4 + s0 * 1.9;
        } else if (s4 < 0.56) {
          kinds[i] = 0;
          sizes[i] = 1.0 + s0 * 1.8;
        } else {
          kinds[i] = 1;
          sizes[i] = 1.0 + s0 * 1.7;
        }
        zones[i] = 0;
      } else {
        positions[i3] = 0;
        positions[i3 + 1] = 0;
        positions[i3 + 2] = 0;

        // Rich organic distribution across hair, neck/shoulders, chest/torso, arms/forearms, smoky edges
        if (s1 < 0.24) zones[i] = 1;       // Hair & flowing hair tips
        else if (s1 < 0.38) zones[i] = 2;  // Neck & shoulders
        else if (s1 < 0.68) zones[i] = 3;  // Upper chest & torso / cloak
        else if (s1 < 0.88) zones[i] = 4;  // Arms & forearms
        else zones[i] = 5;                 // Smoky edges & outer extensions

        // Natural mixture of dark crimson, rich crimson, and occasional brighter red
        if (s4 < 0.22) {
          kinds[i] = 5; // brighter red ember cluster highlight
          sizes[i] = 1.5 + s3 * 2.1;
        } else if (s4 < 0.56) {
          kinds[i] = 3; // rich crimson
          sizes[i] = 1.3 + s3 * 1.9;
        } else {
          kinds[i] = 2; // deep dark crimson
          sizes[i] = 1.1 + s3 * 1.7;
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aSeed2', new THREE.BufferAttribute(seeds2, 1));
    geo.setAttribute('aSeed3', new THREE.BufferAttribute(seeds3, 1));
    geo.setAttribute('aKind', new THREE.BufferAttribute(kinds, 1));
    geo.setAttribute('aZone', new THREE.BufferAttribute(zones, 1));
    return geo;
  }, [isMobile]);

  const initialBox = useMemo(() => computeSpiritNdcBox(size.width, size.height), [size.width, size.height]);

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerVel: { value: new THREE.Vector2(0, 0) },
      uPointerSpeed: { value: 0 },
      uPointerActive: { value: 0 },
      uScroll: { value: 0 },
      uBurst: { value: 0 },
      uIntensity: { value: intensity },
      uSpiritCenter: { value: new THREE.Vector2(initialBox.cx, initialBox.cy) },
      uSpiritHalf: { value: new THREE.Vector2(initialBox.hw, initialBox.hh) },
      uFaceCenter: { value: new THREE.Vector2(...POSE_DATA[0].face) },
      uLeftHand: { value: new THREE.Vector2(...POSE_DATA[0].leftHand) },
      uRightHand: { value: new THREE.Vector2(...POSE_DATA[0].rightHand) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [gl]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat || document.hidden) return;
    const u = mat.uniforms;
    const dt = Math.min(delta, 0.05);
    u.uTime.value += dt;
    u.uScroll.value = scrollProgress;
    u.uIntensity.value += (intensity - u.uIntensity.value) * 0.08;

    const box = computeSpiritNdcBox(size.width, size.height);
    u.uSpiritCenter.value.set(box.cx, box.cy);
    u.uSpiritHalf.value.set(box.hw, box.hh);

    const pose = POSE_DATA[activeSection];
    u.uFaceCenter.value.x += (pose.face[0] - u.uFaceCenter.value.x) * 0.08;
    u.uFaceCenter.value.y += (pose.face[1] - u.uFaceCenter.value.y) * 0.08;
    u.uLeftHand.value.x += (pose.leftHand[0] - u.uLeftHand.value.x) * 0.08;
    u.uLeftHand.value.y += (pose.leftHand[1] - u.uLeftHand.value.y) * 0.08;
    u.uRightHand.value.x += (pose.rightHand[0] - u.uRightHand.value.x) * 0.08;
    u.uRightHand.value.y += (pose.rightHand[1] - u.uRightHand.value.y) * 0.08;

    burstRef.current *= 0.92;
    u.uBurst.value = burstRef.current;

    const p = pointerRef.current;
    p.vx *= 0.92;
    p.vy *= 0.92;
    p.speed *= 0.93;
    u.uPointer.value.x += (p.x - u.uPointer.value.x) * 0.065;
    u.uPointer.value.y += (p.y - u.uPointer.value.y) * 0.065;
    u.uPointerVel.value.x += (p.vx - u.uPointerVel.value.x) * 0.08;
    u.uPointerVel.value.y += (p.vy - u.uPointerVel.value.y) * 0.08;
    u.uPointerSpeed.value += (p.speed - u.uPointerSpeed.value) * 0.08;
    u.uPointerActive.value += (p.active - u.uPointerActive.value) * 0.05;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={initialUniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function ShadowParticleUniverse({ intensity = 1 }: { intensity?: number }) {
  const prefersReduced = useReducedMotion();
  const activeSection = useShadowStore((s) => s.activeSection);
  const scrollProgress = useShadowStore((s) => s.scrollProgress);
  const [gpuReady, setGpuReady] = useState<boolean | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const init = () => {
      if (cancelled) return;
      setIsMobile(window.innerWidth < 768);
      try {
        const probe = document.createElement('canvas');
        const ok = !!(probe.getContext('webgl2') || probe.getContext('webgl'));
        setGpuReady(ok);
      } catch {
        setGpuReady(false);
      }
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(init, { timeout: 350 });
    } else {
      timerId = setTimeout(init, 180);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  if (prefersReduced || gpuReady === false) {
    return <ShadowParticleCanvas />;
  }

  if (gpuReady === null) {
    return null;
  }

  return (
    <WebGLErrorBoundary fallback={<ShadowParticleCanvas />}>
      <div className="pointer-events-none fixed inset-0 z-[12]" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.2], fov: 50, near: 0.1, far: 30 }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: 'high-performance',
          }}
          style={{ background: 'transparent' }}
        >
          <ParticleFieldPoints
            activeSection={activeSection}
            scrollProgress={scrollProgress}
            isMobile={isMobile}
            intensity={intensity}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
