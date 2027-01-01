"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export interface DotGlobeProps {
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

/* مختصات جغرافیایی واقعی مرز کشورها و قاره‌ها (lat, lon) برای رندر نقشه طبیعی کره زمین */
const WORLD_LANDMASS_POLYGONS: Array<Array<[number, number]>> = [
  // Iran (مرز دقیق‌تر ایران برای برجسته‌سازی مبدا)
  [
    [39.4, 44.1], [38.9, 46.5], [38.4, 48.9], [37.4, 49.2], [36.8, 53.9],
    [37.9, 55.2], [37.5, 58.4], [36.5, 61.1], [34.1, 60.5], [31.1, 61.8],
    [29.5, 60.9], [27.2, 62.8], [25.2, 61.4], [25.7, 57.3], [27.1, 56.3],
    [26.6, 54.7], [27.8, 51.5], [30.0, 49.8], [30.4, 48.1], [32.4, 47.7],
    [34.5, 45.5], [36.9, 44.8], [39.4, 44.1],
  ],
  // Europe
  [
    [36.0, -9.0], [43.3, -8.5], [48.5, -4.5], [51.0, 1.8], [53.5, 8.2],
    [57.5, 10.2], [60.2, 5.2], [65.0, 12.0], [70.5, 25.0], [68.0, 38.0],
    [60.0, 30.2], [55.0, 21.0], [54.0, 14.0], [47.5, 16.5], [45.4, 12.3],
    [40.5, 18.0], [38.0, 15.5], [42.0, 11.8], [43.5, 5.4], [41.4, 2.2],
    [36.5, -4.5], [36.0, -9.0],
  ],
  // UK & Ireland
  [
    [50.1, -5.2], [54.6, -3.5], [58.6, -3.1], [57.5, -1.8], [52.8, 1.7],
    [51.1, 1.3], [50.1, -5.2],
  ],
  // Balkans & Greece
  [
    [45.5, 14.5], [45.0, 28.5], [42.0, 28.0], [37.5, 24.0], [38.2, 20.6],
    [42.5, 18.5], [45.5, 14.5],
  ],
  // Turkey, Levant & Arabian Peninsula
  [
    [41.2, 26.2], [42.0, 35.1], [41.5, 41.6], [39.5, 44.0], [31.0, 48.0],
    [29.3, 48.0], [26.2, 50.6], [24.5, 54.4], [25.5, 56.3], [22.5, 59.8],
    [17.0, 54.0], [12.8, 45.0], [18.5, 41.5], [28.0, 34.8], [31.5, 34.4],
    [35.5, 35.8], [36.8, 30.7], [38.4, 26.8], [41.2, 26.2],
  ],
  // Russia, Central Asia, India & East Asia
  [
    [68.0, 38.0], [72.0, 72.0], [73.5, 108.0], [70.0, 145.0], [64.5, 172.0],
    [54.0, 160.0], [52.0, 141.0], [43.0, 132.0], [38.5, 128.0], [35.0, 129.0],
    [38.0, 121.0], [31.2, 121.8], [23.0, 114.0], [19.5, 106.0], [13.5, 109.0],
    [8.8, 104.8], [13.7, 100.5], [16.8, 96.2], [22.3, 91.8], [21.5, 87.5],
    [13.1, 80.3], [8.1, 77.5], [19.0, 72.8], [24.8, 67.0], [25.2, 61.5],
    [37.5, 58.4], [42.0, 52.8], [46.5, 51.0], [47.2, 39.7], [55.0, 37.0],
    [68.0, 38.0],
  ],
  // Japan
  [
    [31.5, 130.5], [35.6, 140.0], [41.5, 141.0], [44.0, 144.5], [39.0, 139.8],
    [34.5, 132.5], [31.5, 130.5],
  ],
  // Africa
  [
    [35.8, -5.8], [37.2, 10.2], [32.8, 13.2], [31.2, 29.9], [30.0, 32.5],
    [22.0, 36.8], [11.8, 51.2], [2.0, 45.3], [-6.8, 39.3], [-18.0, 36.8],
    [-26.0, 32.6], [-34.2, 25.6], [-34.4, 18.5], [-23.0, 14.5], [-12.5, 13.4],
    [-4.3, 11.8], [4.0, 9.7], [6.4, 3.4], [4.8, -7.5], [14.7, -17.4],
    [21.0, -17.0], [28.5, -11.5], [35.8, -5.8],
  ],
  // North America
  [
    [70.0, -162.0], [71.0, -130.0], [62.0, -75.0], [47.5, -53.0], [44.6, -63.6],
    [40.7, -74.0], [32.0, -81.0], [25.8, -80.2], [29.5, -95.0], [22.0, -97.8],
    [16.0, -95.0], [9.0, -79.5], [19.0, -104.3], [24.0, -110.0], [34.0, -118.5],
    [48.0, -124.5], [60.0, -148.0], [70.0, -162.0],
  ],
  // South America
  [
    [11.0, -74.8], [10.5, -66.9], [5.0, -52.3], [-1.4, -48.5], [-8.0, -34.9],
    [-23.0, -43.2], [-34.6, -58.4], [-46.0, -67.5], [-54.8, -68.3],
    [-41.5, -73.0], [-33.0, -71.6], [-18.5, -70.3], [-12.0, -77.0],
    [-2.2, -80.9], [5.5, -77.5], [11.0, -74.8],
  ],
  // Australia
  [
    [-12.4, 130.8], [-12.0, 142.0], [-19.2, 146.8], [-27.5, 153.0],
    [-33.9, 151.2], [-38.1, 145.0], [-35.0, 138.6], [-32.0, 115.8],
    [-22.0, 114.1], [-16.5, 122.8], [-12.4, 130.8],
  ],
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

/** ساخت تکسچر کروی با وضوح بالا (Equirectangular Canvas Texture) با اقیانوس‌ها، خشکی‌های واقعی کشورها، ایران برجسته و خطوط مدارها */
function buildRealisticGlobeTexture(): THREE.CanvasTexture {
  const W = 2048;
  const H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // 1. پس‌زمینه اقیانوس‌ها (روشن و واقعی هماهنگ با تم سفید معماری)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
  oceanGrad.addColorStop(0, "#dbeafe");
  oceanGrad.addColorStop(0.5, "#eff6ff");
  oceanGrad.addColorStop(1, "#dbeafe");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, W, H);

  // 2. شبکه ظریف مدارهای طول و عرض جغرافیایی (Graticule)
  ctx.strokeStyle = "rgba(30, 41, 59, 0.08)";
  ctx.lineWidth = 1.2;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * W;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * H;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // 3. رسم خشکی‌های قاره‌ها و کشورها با بافت نقطه‌ای طبیعی
  WORLD_LANDMASS_POLYGONS.forEach((poly, idx) => {
    const isIran = idx === 0;
    ctx.beginPath();
    poly.forEach(([lat, lon], i) => {
      const x = ((lon + 180) / 360) * W;
      const y = ((90 - lat) / 180) * H;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();

    if (isIran) {
      ctx.fillStyle = "#18181b";
      ctx.fill();
      ctx.strokeStyle = "#ffc808";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    } else {
      ctx.fillStyle = "#cbd5e1";
      ctx.fill();
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });

  // 4. نقاط ظریف топоگرافی روی خشکی‌ها
  const imgData = ctx.getImageData(0, 0, W, H);
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  for (let y = 16; y < H - 16; y += 10) {
    for (let x = 10; x < W - 10; x += 10) {
      const pIdx = (y * W + x) * 4;
      const r = imgData.data[pIdx];
      const b = imgData.data[pIdx + 2];
      // روی خشکی‌ها (به‌جز اقیانوس آبی روشن)
      if (b - r < 18) {
        ctx.beginPath();
        ctx.arc(x, y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export const DotGlobeCanvas: React.FC<DotGlobeProps> = ({
  globeRadius = 1.24,
  className,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      46,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0, 3.35);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // نورپردازی واقعی خورشیدی برای کره زمین
    const ambient = new THREE.AmbientLight(0xffffff, 1.25);
    scene.add(ambient);
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.35);
    sunLight.position.set(4, 3, 5);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
    // زاویه ثابت اولیه دقیقاً رو به ایران، اروپا، خاورمیانه و آسیا (بدون چرخش خودکار مداوم)
    globeGroup.rotation.y = -2.32;
    globeGroup.rotation.x = 0.42;
    scene.add(globeGroup);

    // 1. کره زمین واقعی با نقشه کشورها و برجستگی نرم
    const worldTex = buildRealisticGlobeTexture();
    const sphereGeo = new THREE.SphereGeometry(globeRadius, 72, 72);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: worldTex,
      roughness: 0.68,
      metalness: 0.06,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphereMesh);

    // 2. هاله ظریف اتمسفر دور کره
    const atmosGeo = new THREE.SphereGeometry(globeRadius * 1.035, 64, 64);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.14,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    // 3. شبکه کروی خیلی ظریف الهام‌گرفته از DotGlobeHero
    const wireGeo = new THREE.SphereGeometry(globeRadius * 1.004, 42, 42);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.045,
      wireframe: true,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // 4. پین‌های شهرهای نمایشگاهی + خطوط کمانی که آهسته و طبیعی رسم می‌شوند
    const originHub = EXHIBITION_HUBS[0];
    const originVec = latLonToVec3(originHub.lat, originHub.lon, globeRadius * 1.012);

    const disposables: Array<{ dispose: () => void }> = [
      worldTex,
      sphereGeo,
      sphereMat,
      atmosGeo,
      atmosMat,
      wireGeo,
      wireMat,
    ];

    interface AnimatedArc {
      geo: THREE.BufferGeometry;
      totalPoints: number;
      headMesh: THREE.Mesh;
      curvePts: THREE.Vector3[];
      delaySec: number;
      drawDurationSec: number;
    }

    const animatedArcs: AnimatedArc[] = [];
    const ARC_SEGMENTS = 96;

    EXHIBITION_HUBS.forEach((hub, idx) => {
      const pos = latLonToVec3(hub.lat, hub.lon, globeRadius * 1.014);

      // حلقه پایه پین روی سطح کشور
      const ringPinGeo = new THREE.RingGeometry(
        hub.isOrigin ? 0.032 : 0.022,
        hub.isOrigin ? 0.052 : 0.036,
        24
      );
      const ringPinMat = new THREE.MeshBasicMaterial({
        color: hub.isOrigin ? 0xffc808 : 0x0b0b0e,
        side: THREE.DoubleSide,
      });
      const ringPin = new THREE.Mesh(ringPinGeo, ringPinMat);
      ringPin.position.copy(pos);
      ringPin.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ringPin);

      // نقطه مرکزی پین
      const dotGeo = new THREE.SphereGeometry(hub.isOrigin ? 0.026 : 0.018, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({
        color: hub.isOrigin ? 0x0b0b0e : 0xffc808,
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      globeGroup.add(dot);

      disposables.push(ringPinGeo, ringPinMat, dotGeo, dotMat);

      if (!hub.isOrigin) {
        // ارتفاع کمان متناسب با فاصله واقعی دو کشور تا کاملاً طبیعی دیده شود
        const chordDist = originVec.distanceTo(pos);
        const arcLift = globeRadius * (1.06 + chordDist * 0.16);
        const mid = originVec
          .clone()
          .add(pos)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(arcLift);

        const curve = new THREE.QuadraticBezierCurve3(originVec, mid, pos);
        const pts = curve.getPoints(ARC_SEGMENTS);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
        arcGeo.setDrawRange(0, 0);

        const arcMat = new THREE.LineBasicMaterial({
          color: 0x0b0b0e,
          transparent: true,
          opacity: 0.85,
        });
        const arcLine = new THREE.Line(arcGeo, arcMat);
        globeGroup.add(arcLine);

        // گوی طلایی کوچک سرِ خط در حال حرکت آهسته به سمت مقصد
        const headGeo = new THREE.SphereGeometry(0.02, 12, 12);
        const headMat = new THREE.MeshBasicMaterial({ color: 0xffc808 });
        const headMesh = new THREE.Mesh(headGeo, headMat);
        headMesh.visible = false;
        globeGroup.add(headMesh);

        disposables.push(arcGeo, arcMat, headGeo, headMat);

        animatedArcs.push({
          geo: arcGeo,
          totalPoints: pts.length,
          headMesh,
          curvePts: pts,
          delaySec: (idx - 1) * 0.85,
          drawDurationSec: 3.4, // رسم آهسته و طبیعی هر خط طی ۳.۴ ثانیه
        });
      }
    });

    // چرخش فقط با اراده کاربر توسط ماوس / تاچ (همراه با اینرسی نرم پس از رها کردن)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.0055;
      velX = dy * 0.0045;
      globeGroup.rotation.y += velY;
      globeGroup.rotation.x = Math.max(
        -1.05,
        Math.min(1.05, globeGroup.rotation.x + velX)
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let visible = true;
    let startClock: number | null = null;
    const TOTAL_CYCLE_SEC = 13.5; // چرخه آرام رسم خطوط، مکث روی نقشه کامل، و تکرار ملایم

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    const animate = (nowMs: number) => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;

      if (startClock === null) startClock = nowMs;
      const elapsedSec = ((nowMs - startClock) / 1000) % TOTAL_CYCLE_SEC;

      // اینرسی نرم فقط وقتی کاربر با ماوس چرخانده و رها کرده باشد (در حالت عادی ثابت است)
      if (!isDragging && (Math.abs(velX) > 0.00005 || Math.abs(velY) > 0.00005)) {
        globeGroup.rotation.y += velY;
        globeGroup.rotation.x = Math.max(
          -1.05,
          Math.min(1.05, globeGroup.rotation.x + velX)
        );
        velX *= 0.92;
        velY *= 0.92;
      }

      // رسم تدریجی، نرم و آهسته خطوط پرواز از تهران به کشورها
      for (const arc of animatedArcs) {
        const localT = (elapsedSec - arc.delaySec) / arc.drawDurationSec;
        if (localT <= 0) {
          arc.geo.setDrawRange(0, 0);
          arc.headMesh.visible = false;
        } else if (localT < 1) {
          // Ease-in-out cubic برای حرکت کاملاً طبیعی
          const eased =
            localT < 0.5
              ? 4 * localT * localT * localT
              : 1 - Math.pow(-2 * localT + 2, 3) / 2;
          const count = Math.max(2, Math.floor(eased * arc.totalPoints));
          arc.geo.setDrawRange(0, count);
          arc.headMesh.visible = true;
          arc.headMesh.position.copy(arc.curvePts[count - 1]);
        } else {
          arc.geo.setDrawRange(0, arc.totalPoints);
          arc.headMesh.visible = true;
          arc.headMesh.position.copy(arc.curvePts[arc.totalPoints - 1]);
        }
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [globeRadius]);

  return (
    <div
      className={cn(
        "relative w-full h-[380px] sm:h-[460px] select-none flex flex-col items-center justify-center",
        className
      )}
    >
      {/* بدون کادر و بدون بوردر کارت — کره آزاد روی صفحه سفید */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="کره زمین سه‌بعدی تعاملی؛ برای چرخش با ماوس بکشید"
      />

      <span className="pointer-events-none -mt-3 text-[11px] font-medium text-zinc-500">
        برای چرخش کره زمین، با ماوس بکشید · مبدا خطوط: ایران (تهران)
      </span>
    </div>
  );
};

export default DotGlobeCanvas;
