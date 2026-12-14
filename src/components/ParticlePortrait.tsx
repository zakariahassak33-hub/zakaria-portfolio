import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParticlePortraitProps {
  portraitUrl: string | null;
  name: string;
}

function createPlaceholderSourceCanvas(): HTMLCanvasElement {
  const size = 420;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, size, size);

  // Inner subtle ember glow
  const grad = ctx.createRadialGradient(cx, cy, 16, cx, cy, 170);
  grad.addColorStop(0, 'rgba(249, 115, 22, 0.36)');
  grad.addColorStop(0.55, 'rgba(239, 68, 68, 0.14)');
  grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Outer dashed precision ring
  ctx.save();
  ctx.strokeStyle = 'rgba(249, 115, 22, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.arc(cx, cy, 152, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Main ring
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 128, 0, Math.PI * 2);
  ctx.stroke();

  // Inner subtle ring
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.stroke();

  // Monogram "ZH"
  ctx.fillStyle = '#fafafa';
  ctx.font = '700 104px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ZH', cx, cy + 4);

  return canvas;
}

export const ParticlePortrait: React.FC<ParticlePortraitProps> = ({ portraitUrl, name }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [integrity, setIntegrity] = useState(100);

  useEffect(() => {
    const host = canvasHostRef.current;
    const wrapper = wrapperRef.current;
    if (!host || !wrapper) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = host.clientWidth || 380;
    const height = host.clientHeight || 380;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 2200);
    // Keep full 420x420 field comfortably framed on both desktop and narrow mobile screens
    const fitCameraZ = (w: number, h: number) => {
      const minDim = Math.min(w, h);
      return minDim < 360 ? 640 : 570;
    };
    camera.position.z = fitCameraZ(width, height);

    let scrollTriggerInstance: ScrollTrigger | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let points: THREE.Points | null = null;
    let pointerRafId = 0;

    const targetPointer = new THREE.Vector2(0, 0);
    const currentPointer = new THREE.Vector2(0, 0);

    const renderScene = () => {
      renderer.render(scene, camera);
    };

    const buildParticlesFromCanvas = (sourceCanvas: HTMLCanvasElement) => {
      const ctx = sourceCanvas.getContext('2d');
      if (!ctx) return;

      const imgWidth = sourceCanvas.width;
      const imgHeight = sourceCanvas.height;
      const imgData = ctx.getImageData(0, 0, imgWidth, imgHeight).data;

      const step = isMobile ? 4 : 3;
      const positions: number[] = [];
      const targets: number[] = [];
      const colors: number[] = [];
      const randoms: number[] = [];

      for (let y = 0; y < imgHeight; y += step) {
        for (let x = 0; x < imgWidth; x += step) {
          const idx = (y * imgWidth + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const a = imgData[idx + 3];

          const brightness = (r + g + b) / 3;
          if (a > 36 && brightness > 16) {
            const px = x - imgWidth / 2;
            const py = -(y - imgHeight / 2);
            const pz = (brightness / 255 - 0.5) * 14;

            positions.push(px, py, pz);

            // Organic radial + curl dispersion target
            const rand = Math.random();
            const angle = Math.atan2(py, px) + (rand - 0.5) * 1.65;
            const radius = 170 + Math.random() * 440;
            const tx = px + Math.cos(angle) * radius;
            const ty = py + Math.sin(angle) * radius + (Math.random() - 0.35) * 180;
            const tz = (Math.random() - 0.2) * 520;
            targets.push(tx, ty, tz);

            colors.push(r / 255, g / 255, b / 255);
            randoms.push(rand);
          }
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('aTarget', new THREE.Float32BufferAttribute(targets, 3));
      geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('aRandom', new THREE.Float32BufferAttribute(randoms, 1));

      material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uProgress: { value: 0 },
          uPointSize: { value: isMobile ? 3.1 : 2.65 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: `
          attribute vec3 aTarget;
          attribute vec3 aColor;
          attribute float aRandom;
          uniform float uProgress;
          uniform float uPointSize;
          uniform vec2 uPointer;
          varying vec3 vColor;
          varying float vAlpha;
          varying float vDissolve;

          void main() {
            vColor = aColor;
            float delay = aRandom * 0.28;
            float localProgress = clamp((uProgress - delay) / (1.0 - delay), 0.0, 1.0);
            float eased = localProgress * localProgress * (3.0 - 2.0 * localProgress);
            vDissolve = eased;

            // Subtle swirl arc during dispersion
            float swirlAngle = eased * (aRandom - 0.5) * 2.2;
            vec3 basePos = mix(position, aTarget, eased);
            float s = sin(swirlAngle);
            float c = cos(swirlAngle);
            vec3 rotated = vec3(
              basePos.x * c - basePos.y * s,
              basePos.x * s + basePos.y * c,
              basePos.z
            );

            // Subtle parallax offset driven by pointer at rest
            rotated.x += uPointer.x * (1.0 - eased) * (6.0 + aRandom * 6.0);
            rotated.y += uPointer.y * (1.0 - eased) * (6.0 + aRandom * 6.0);

            vAlpha = 1.0 - eased * 0.94;

            vec4 mvPosition = modelViewMatrix * vec4(rotated, 1.0);
            gl_PointSize = uPointSize * (1.0 + eased * 0.9) * (440.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          varying float vDissolve;

          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;

            float softEdge = smoothstep(0.5, 0.12, dist);
            vec3 ember = vec3(0.976, 0.451, 0.086);
            vec3 finalColor = mix(vColor, ember, vDissolve * 0.6);

            gl_FragColor = vec4(finalColor, vAlpha * softEdge);
          }
        `,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);
      renderScene();

      if (!prefersReducedMotion) {
        const heroEl = document.getElementById('hero-section') || host;
        scrollTriggerInstance = ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.3,
          onUpdate: (self) => {
            if (material) {
              material.uniforms.uProgress.value = self.progress;
              setIntegrity(Math.max(0, Math.round((1 - self.progress) * 100)));
              renderScene();
            }
          },
        });
      }
    };

    if (portraitUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const size = 420;
        const offscreen = document.createElement('canvas');
        offscreen.width = size;
        offscreen.height = size;
        const ctx = offscreen.getContext('2d');
        if (ctx) {
          // Center-crop image nicely into square canvas
          const scale = Math.max(size / img.width, size / img.height);
          const sw = img.width * scale;
          const sh = img.height * scale;
          ctx.drawImage(img, (size - sw) / 2, (size - sh) / 2, sw, sh);
          buildParticlesFromCanvas(offscreen);
        }
      };
      img.onerror = () => {
        buildParticlesFromCanvas(createPlaceholderSourceCanvas());
      };
      img.src = portraitUrl;
    } else {
      buildParticlesFromCanvas(createPlaceholderSourceCanvas());
    }

    const animatePointerTilt = () => {
      currentPointer.lerp(targetPointer, 0.12);
      if (material && points) {
        material.uniforms.uPointer.value.copy(currentPointer);
        points.rotation.y = currentPointer.x * 0.06;
        points.rotation.x = -currentPointer.y * 0.06;
        renderScene();
      }
      if (currentPointer.distanceTo(targetPointer) > 0.002) {
        pointerRafId = requestAnimationFrame(animatePointerTilt);
      } else {
        pointerRafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || isMobile) return;
      const rect = wrapper.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetPointer.set(nx, ny);
      if (!pointerRafId) {
        pointerRafId = requestAnimationFrame(animatePointerTilt);
      }
    };

    const handlePointerLeave = () => {
      if (prefersReducedMotion || isMobile) return;
      targetPointer.set(0, 0);
      if (!pointerRafId) {
        pointerRafId = requestAnimationFrame(animatePointerTilt);
      }
    };

    wrapper.addEventListener('pointermove', handlePointerMove);
    wrapper.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || 380;
      const h = host.clientHeight || 380;
      camera.aspect = w / h;
      camera.position.z = fitCameraZ(w, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderScene();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      wrapper.removeEventListener('pointermove', handlePointerMove);
      wrapper.removeEventListener('pointerleave', handlePointerLeave);
      if (pointerRafId) cancelAnimationFrame(pointerRafId);
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      renderer.dispose();
    };
  }, [portraitUrl]);

  if (webglFailed) {
    return (
      <div className="mx-auto flex h-[360px] w-full max-w-[380px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111114] p-8 text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-orange-500/70 bg-orange-500/10 font-display text-3xl font-bold text-zinc-100">
          ZH
        </div>
        <p className="mt-4 text-sm font-medium text-zinc-300">{name}</p>
        <p className="mt-1 text-xs text-zinc-500">Portrait placeholder (WebGL unavailable)</p>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className="relative mx-auto flex w-full max-w-[420px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0d0d10]/80 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm"
    >
      {/* Ambient radial glow behind particle field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(249, 115, 22, 0.16) 0%, rgba(239, 68, 68, 0.05) 45%, transparent 72%)',
        }}
      />

      {/* Precision corner brackets */}
      <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-orange-500/60" />
      <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-orange-500/60" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-orange-500/60" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-orange-500/60" />

      {/* Top telemetry bar */}
      <div className="relative z-10 flex w-full items-center justify-between px-2 pt-1 font-mono text-[10px] tracking-wider text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          WEBGL PARTICLE FIELD
        </span>
        <span className="text-zinc-400">
          INTEGRITY: <span className="text-orange-400">{integrity}%</span>
        </span>
      </div>

      {/* Three.js Canvas Host */}
      <div
        ref={canvasHostRef}
        aria-label={`${name} interactive particle portrait`}
        className="relative z-10 h-[320px] w-full sm:h-[360px]"
      />

      {/* Bottom status caption */}
      <div className="relative z-10 flex w-full items-center justify-between border-t border-white/5 px-2 pt-2.5 pb-1 font-mono text-[10px] tracking-wider text-zinc-500">
        <span>{portraitUrl ? 'PORTRAIT ACTIVE' : 'ZH PARTICLE EMBLEM'}</span>
        <span>SCROLL TO DISSOLVE</span>
      </div>
    </div>
  );
};
