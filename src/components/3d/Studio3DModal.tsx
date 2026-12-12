import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useExperience } from '../../context/ExperienceContext';
import { useQuoteModal } from '../../context/QuoteContext';
import { WINORA_PRODUCTS, type ProductSystemId } from '../../data/winoraData';
import type { FrameFinish } from './Winora3DWindow';

const STUDIO_FINISHES: {
  id: FrameFinish;
  label: string;
  hex: string;
  metalness: number;
  roughness: number;
}[] = [
  { id: 'obsidian', label: 'Obsidian', hex: '#121824', metalness: 0.85, roughness: 0.25 },
  { id: 'gold', label: 'Champagne', hex: '#d4a13e', metalness: 0.92, roughness: 0.22 },
  { id: 'bronze', label: 'Bronze', hex: '#5c4332', metalness: 0.8, roughness: 0.3 },
  { id: 'pearl', label: 'Silver', hex: '#cbd5e1', metalness: 0.9, roughness: 0.2 },
];

export const Studio3DModal: React.FC = () => {
  const { studioSystem, closeStudioModal } = useExperience();
  const { openQuoteModal } = useQuoteModal();

  const wrapRef = useRef<HTMLDivElement>(null);
  const [opPercent, setOpPercent] = useState(0);
  const [finishId, setFinishId] = useState<FrameFinish>('obsidian');
  const [wireframe, setWireframe] = useState(false);

  const stateRef = useRef({
    op: 0,
    finish: STUDIO_FINISHES[0],
    wireframe: false,
    system: studioSystem || ('sliding' as ProductSystemId),
  });

  useEffect(() => {
    const fin = STUDIO_FINISHES.find((f) => f.id === finishId) || STUDIO_FINISHES[0];
    stateRef.current = {
      op: opPercent / 100,
      finish: fin,
      wireframe,
      system: studioSystem || 'sliding',
    };
  }, [opPercent, finishId, wireframe, studioSystem]);

  useEffect(() => {
    if (studioSystem) {
      setOpPercent(25);
      setWireframe(false);
    }
  }, [studioSystem]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && studioSystem) closeStudioModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [studioSystem, closeStudioModal]);

  useEffect(() => {
    if (!studioSystem) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const width = Math.max(wrap.clientWidth, 300);
    const height = Math.max(wrap.clientHeight, 300);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060c18);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    wrap.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const key = new THREE.DirectionalLight(0xf6d58e, 1.9);
    key.position.set(4, 6, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x60a5fa, 0.95);
    fill.position.set(-4, 2, -4);
    scene.add(fill);

    const grid = new THREE.GridHelper(12, 20, 0xd4a13e, 0x1e293b);
    grid.position.y = -1.85;
    (grid.material as THREE.Material).opacity = 0.25;
    (grid.material as THREE.Material).transparent = true;
    scene.add(grid);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x121824,
      metalness: 0.85,
      roughness: 0.25,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf6d58e,
      metalness: 0.94,
      roughness: 0.18,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      metalness: 0.1,
      roughness: 0.06,
      transparent: true,
      opacity: 0.34,
    });

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const makeFramedGlass = (w: number, h: number, includePane = true) => {
      const g = new THREE.Group();
      const t = 0.09;
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, t, 0.12), frameMat);
      top.position.y = h / 2 - t / 2;
      const bot = new THREE.Mesh(new THREE.BoxGeometry(w, t, 0.12), frameMat);
      bot.position.y = -h / 2 + t / 2;
      const l = new THREE.Mesh(new THREE.BoxGeometry(t, h, 0.12), frameMat);
      l.position.x = -w / 2 + t / 2;
      const r = new THREE.Mesh(new THREE.BoxGeometry(t, h, 0.12), frameMat);
      r.position.x = w / 2 - t / 2;
      g.add(top, bot, l, r);
      if (includePane) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2, h - t * 2, 0.03), glassMat);
        g.add(p);
      }
      return g;
    };

    let slidePanel: THREE.Group | null = null;
    let casementPivot: THREE.Group | null = null;
    let bf1: THREE.Group | null = null;
    let bf2: THREE.Group | null = null;
    let tiltPivot: THREE.Group | null = null;
    let handrailGlass: THREE.Mesh | null = null;
    let patchPivot: THREE.Group | null = null;

    if (studioSystem === 'sliding') {
      const outer = makeFramedGlass(3.8, 3.2, false);
      const p1 = makeFramedGlass(1.85, 3.0);
      p1.position.set(-0.9, 0, 0.06);
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.16), goldMat);
      h1.position.set(0.78, 0, 0.04);
      p1.add(h1);
      const p2 = makeFramedGlass(1.85, 3.0);
      p2.position.set(0.9, 0, -0.06);
      modelGroup.add(outer, p1, p2);
      slidePanel = p1;
    } else if (studioSystem === 'casement') {
      const outer = makeFramedGlass(2.6, 3.2, false);
      const pivot = new THREE.Group();
      pivot.position.set(-1.22, 0, 0);
      const sash = makeFramedGlass(2.44, 3.02);
      sash.position.set(1.22, 0, 0);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 0.16), goldMat);
      h.position.set(1.05, 0, 0.05);
      sash.add(h);
      pivot.add(sash);
      modelGroup.add(outer, pivot);
      casementPivot = pivot;
    } else if (studioSystem === 'sliding-folding') {
      const outer = makeFramedGlass(4.2, 3.2, false);
      const p1 = new THREE.Group();
      p1.position.set(-2.0, 0, 0);
      const s1 = makeFramedGlass(1.34, 3.0);
      s1.position.set(0.67, 0, 0);
      p1.add(s1);
      const p2 = new THREE.Group();
      p2.position.set(1.34, 0, 0);
      const s2 = makeFramedGlass(1.34, 3.0);
      s2.position.set(0.67, 0, 0);
      p2.add(s2);
      p1.add(p2);
      const s3 = makeFramedGlass(1.34, 3.0);
      s3.position.set(1.34, 0, 0);
      modelGroup.add(outer, p1, s3);
      bf1 = p1;
      bf2 = p2;
    } else if (studioSystem === 'tilt-turn') {
      const outer = makeFramedGlass(2.4, 3.0, false);
      const pivot = new THREE.Group();
      pivot.position.set(0, -1.42, 0);
      const sash = makeFramedGlass(2.22, 2.82);
      sash.position.set(0, 1.42, 0);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.4, 0.16), goldMat);
      h.position.set(0.95, 0, 0.05);
      sash.add(h);
      pivot.add(sash);
      modelGroup.add(outer, pivot);
      tiltPivot = pivot;
    } else if (studioSystem === 'handrails') {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 20), goldMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.y = 0.9;
      const postL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), frameMat);
      postL.position.set(-1.95, -0.2, 0);
      const postR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), frameMat);
      postR.position.set(1.95, -0.2, 0);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(3.7, 1.7, 0.04), glassMat);
      glass.position.y = -0.1;
      modelGroup.add(rail, postL, postR, glass);
      handrailGlass = glass;
    } else {
      const pivot = new THREE.Group();
      pivot.position.set(-0.9, 0, 0);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.3, 0.05), glassMat);
      glass.position.x = 0.95;
      const topPatch = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.12), goldMat);
      topPatch.position.set(0.22, 1.57, 0);
      const botPatch = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.12), goldMat);
      botPatch.position.set(0.22, -1.57, 0);
      const pull = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 16), goldMat);
      pull.position.set(1.65, 0, 0.12);
      pivot.add(glass, topPatch, botPatch, pull);
      modelGroup.add(pivot);
      patchPivot = pivot;
    }

    let isOrbiting = false;
    let prevX = 0;
    let prevY = 0;
    let rotX = 0.12;
    let rotY = -0.32;

    const onDown = (e: PointerEvent) => {
      isOrbiting = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isOrbiting) return;
      rotY += (e.clientX - prevX) * 0.008;
      rotX = Math.max(-0.5, Math.min(0.6, rotX + (e.clientY - prevY) * 0.006));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isOrbiting = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(() => {
      if (!wrap) return;
      const w = Math.max(wrap.clientWidth, 1);
      const h = Math.max(wrap.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(wrap);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const { op, finish, wireframe: wf } = stateRef.current;

      frameMat.color.lerp(new THREE.Color(finish.hex), 0.12);
      frameMat.metalness = THREE.MathUtils.lerp(frameMat.metalness, finish.metalness, 0.12);
      frameMat.roughness = THREE.MathUtils.lerp(frameMat.roughness, finish.roughness, 0.12);

      frameMat.wireframe = wf;
      glassMat.wireframe = wf;
      goldMat.wireframe = wf;

      modelGroup.rotation.y += (rotY - modelGroup.rotation.y) * 0.12;
      modelGroup.rotation.x += (rotX - modelGroup.rotation.x) * 0.12;

      if (slidePanel) slidePanel.position.x = -0.9 + op * 1.65;
      if (casementPivot) casementPivot.rotation.y = -op * 1.45;
      if (bf1 && bf2) {
        bf1.rotation.y = op * 1.25;
        bf2.rotation.y = -op * 2.5;
      }
      if (tiltPivot) tiltPivot.rotation.x = -op * 0.35;
      if (handrailGlass) handrailGlass.position.y = -0.1 + Math.sin(op * Math.PI) * 0.25;
      if (patchPivot) patchPivot.rotation.y = -op * 1.4;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) obj.geometry.dispose();
      });
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      frameMat.dispose();
      goldMat.dispose();
      glassMat.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, [studioSystem]);

  const productMeta = WINORA_PRODUCTS.find((p) => p.id === studioSystem) || WINORA_PRODUCTS[0];

  return (
    <AnimatePresence>
      {studioSystem && (
        <motion.div
          key="studio-3d-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeStudioModal}
          className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-6 bg-[#050a14]/85 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-3d-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl bg-[#0a1326] border border-[#f6d58e]/35 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeStudioModal}
              aria-label="Close 3D Studio"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#050a14]/80 border border-white/15 hover:border-[#f6d58e] text-white flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Interactive 3D Orbit Canvas */}
            <div
              ref={wrapRef}
              className="drag-3d-zone lg:col-span-8 relative h-[340px] sm:h-[460px] lg:h-[540px] bg-[#050a14] cursor-grab active:cursor-grabbing"
            >
              <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 rounded-full bg-[#0a1326]/80 backdrop-blur-md border border-[#f6d58e]/25 text-[10px] font-mono text-[#fdf0d1] pointer-events-none">
                DRAG TO ORBIT 360°
              </div>
            </div>

            {/* Right Live 3D Inspector Controls */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between bg-[#0a1326] border-t lg:border-t-0 lg:border-l border-white/10">
              <div>
                <span className="text-[10px] font-bold tracking-[0.28em] uppercase text-[#e8bf63]">
                  WINORA 3D STUDIO
                </span>
                <h3
                  id="studio-3d-title"
                  className="font-serif text-xl sm:text-2xl text-white font-medium mt-1 mb-2"
                >
                  {productMeta.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {productMeta.shortDescription}
                </p>

                {/* Operate Mechanism Slider */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-[#fdf0d1]">Operate Mechanism</span>
                    <span className="font-mono text-[#f6d58e]">{opPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={opPercent}
                    onChange={(e) => setOpPercent(Number(e.target.value))}
                    className="gold-slider w-full"
                  />
                </div>

                {/* Frame Finish Swatches */}
                <div className="mb-6">
                  <span className="block text-xs font-semibold text-[#fdf0d1] mb-2.5">
                    Frame Finish
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {STUDIO_FINISHES.map((fin) => {
                      const active = finishId === fin.id;
                      return (
                        <button
                          key={fin.id}
                          type="button"
                          onClick={() => setFinishId(fin.id)}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-xs transition-all ${
                            active
                              ? 'border-[#f6d58e] bg-[#e8bf63]/15 text-[#fdf0d1]'
                              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-white/30"
                            style={{ backgroundColor: fin.hex }}
                          />
                          {fin.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Blueprint Wireframe Toggle */}
                <button
                  type="button"
                  onClick={() => setWireframe((prev) => !prev)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-[#e8bf63]/15 border border-[#f6d58e]/30 text-xs font-medium text-[#fdf0d1] flex items-center justify-between mb-6 transition-all"
                >
                  <span>Architectural Blueprint Wireframe</span>
                  <span className="font-mono text-[10px]">
                    {wireframe ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const val = productMeta.enquiryValue;
                  closeStudioModal();
                  openQuoteModal(val, finishId);
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#f6d58e] via-[#d4a13e] to-[#b68324] text-[#050a14] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_12px_32px_-6px_rgba(212,161,62,0.5)] hover:shadow-[0_16px_40px_-4px_rgba(246,213,142,0.7)] transition-all"
              >
                Request Quote for This System →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
