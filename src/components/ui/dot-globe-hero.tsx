"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export interface DotGlobeProps {
  rotationSpeed?: number;
  globeRadius?: number;
  className?: string;
}

interface HubCoord {
  name: string;
  lat: number;
  lon: number;
  isOrigin?: boolean;
}

const EXHIBITION_HUBS: HubCoord[] = [
  { name: "Tehran", lat: 35.69, lon: 51.39, isOrigin: true },
  { name: "Frankfurt", lat: 50.11, lon: 8.68 },
  { name: "Munich", lat: 48.14, lon: 11.58 },
  { name: "Istanbul", lat: 41.01, lon: 28.98 },
  { name: "Dubai", lat: 25.2, lon: 55.27 },
  { name: "Moscow", lat: 55.75, lon: 37.62 },
  { name: "Shanghai", lat: 31.23, lon: 121.47 },
];

function latLonToVec3(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Three.js WebGL Wireframe & Dot Globe inspired by DotGlobeHero.
 * Renders a 64x64 wireframe sphere, latitude/longitude point cloud,
 * and glowing arcs from Tehran to European & Asian exhibition hubs.
 */
export const DotGlobeCanvas: React.FC<DotGlobeProps> = ({
  rotationSpeed = 0.0045,
  globeRadius = 1.18,
  className,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      52,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0, 3.15);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);
    const pointLight = new THREE.PointLight(0xffc808, 1.4, 20);
    pointLight.position.set(6, 6, 8);
    scene.add(pointLight);

    const globeGroup = new THREE.Group();
    // Initial orientation facing Iran / Europe / Middle East
    globeGroup.rotation.y = -2.15;
    globeGroup.rotation.x = 0.28;
    scene.add(globeGroup);

    // 1. Core dark inner sphere so back-side wireframe lines are subtly occluded
    const coreGeo = new THREE.SphereGeometry(globeRadius * 0.985, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x07070b,
      transparent: true,
      opacity: 0.78,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // 2. Signature 64x64 Wireframe Sphere (exact geometry from DotGlobeHero)
    const wireGeo = new THREE.SphereGeometry(globeRadius, 64, 64);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffc808,
      transparent: true,
      opacity: 0.17,
      wireframe: true,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // 3. Outer subtle white wireframe shell + dotted latitude/longitude halo
    const dotPositions: number[] = [];
    const latSteps = 28;
    const lonSteps = 56;
    for (let i = 1; i < latSteps; i++) {
      const lat = -90 + (180 * i) / latSteps;
      for (let j = 0; j < lonSteps; j++) {
        const lon = -180 + (360 * j) / lonSteps;
        const v = latLonToVec3(lat, lon, globeRadius * 1.008);
        dotPositions.push(v.x, v.y, v.z);
      }
    }
    const dotsGeo = new THREE.BufferGeometry();
    dotsGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(dotPositions, 3)
    );
    const dotsMat = new THREE.PointsMaterial({
      color: 0xf4f4f6,
      size: 0.022,
      transparent: true,
      opacity: 0.48,
    });
    const dotsPoints = new THREE.Points(dotsGeo, dotsMat);
    globeGroup.add(dotsPoints);

    // 4. Orbital ring around the globe
    const orbitGeo = new THREE.RingGeometry(
      globeRadius * 1.24,
      globeRadius * 1.252,
      96
    );
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xffc808,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI / 2.5;
    orbitRing.rotation.y = 0.32;
    scene.add(orbitRing);

    // 5. Exhibition Hub Nodes + Glowing Arcs from Tehran
    const originHub = EXHIBITION_HUBS[0];
    const originVec = latLonToVec3(originHub.lat, originHub.lon, globeRadius * 1.012);

    const disposables: Array<{ dispose: () => void }> = [
      coreGeo,
      coreMat,
      wireGeo,
      wireMat,
      dotsGeo,
      dotsMat,
      orbitGeo,
      orbitMat,
    ];

    EXHIBITION_HUBS.forEach((hub) => {
      const pos = latLonToVec3(hub.lat, hub.lon, globeRadius * 1.015);
      const pinGeo = new THREE.SphereGeometry(hub.isOrigin ? 0.045 : 0.03, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({
        color: hub.isOrigin ? 0xffc808 : 0xffffff,
      });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(pos);
      globeGroup.add(pin);
      disposables.push(pinGeo, pinMat);

      if (!hub.isOrigin) {
        const mid = originVec
          .clone()
          .add(pos)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(globeRadius * 1.28);
        const curve = new THREE.QuadraticBezierCurve3(originVec, mid, pos);
        const pts = curve.getPoints(44);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const arcMat = new THREE.LineBasicMaterial({
          color: 0xffc808,
          transparent: true,
          opacity: 0.75,
        });
        const arcLine = new THREE.Line(arcGeo, arcMat);
        globeGroup.add(arcLine);
        disposables.push(arcGeo, arcMat);
      }
    });

    // Interactive pointer drag support + automatic rotation from DotGlobeHero
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      globeGroup.rotation.y += dx * 0.006;
      globeGroup.rotation.x = Math.max(
        -0.8,
        Math.min(0.8, globeGroup.rotation.x + dy * 0.005)
      );
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;
      if (!isDragging && !reduceMotion) {
        globeGroup.rotation.y += rotationSpeed;
        globeGroup.rotation.x += rotationSpeed * 0.12;
        globeGroup.rotation.z += rotationSpeed * 0.05;
        orbitRing.rotation.z -= rotationSpeed * 0.45;
      }
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [globeRadius, rotationSpeed]);

  return (
    <div
      className={cn(
        "relative w-full h-[360px] sm:h-[420px] rounded-3xl bg-gradient-to-br from-[#070709] via-[#0c0d14] to-[#12100a] border border-[#ffc808]/25 overflow-hidden select-none",
        className
      )}
    >
      {/* Ambient pulsing glows inspired by DotGlobeHeroDemo */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-52 h-52 bg-[#ffc808]/12 rounded-full blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-44 h-44 bg-[#ffc808]/8 rounded-full blur-3xl animate-pulse" />

      {/* Top badge */}
      <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc808]/15 border border-[#ffc808]/35 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-[#ffc808] animate-ping" />
        <span className="text-[11px] font-extrabold text-[#ffc808]">
          شبکه جهانی اجرای غرفه
        </span>
      </div>

      {/* Three.js Canvas Mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="کره سه‌بعدی شبکه بین‌المللی غرفه‌سازی تمی اکسپو"
      />

      {/* Bottom caption */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-between rounded-2xl bg-black/65 border border-white/10 px-3.5 py-2 backdrop-blur-md text-[11px] text-zinc-300">
        <span>مبدا مهندسی: تهران</span>
        <span className="text-[#ffc808] font-bold">اروپا · خاورمیانه · آسیا</span>
      </div>
    </div>
  );
};

export default DotGlobeCanvas;
