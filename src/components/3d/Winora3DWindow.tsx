import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ProductSystemId } from '../../data/winoraData';

export type WindowMode = 'closed' | 'slide' | 'casement' | 'tilt' | 'exploded';
export type FrameFinish = 'obsidian' | 'gold' | 'bronze' | 'pearl';
export type LightingMode = 'golden' | 'midnight';

interface Winora3DWindowProps {
  initialMode?: WindowMode;
  finish?: FrameFinish;
  systemType?: ProductSystemId;
  showControls?: boolean;
  className?: string;
}

const FINISH_COLORS: Record<FrameFinish, { color: number; metalness: number; roughness: number }> = {
  obsidian: { color: 0x18202c, metalness: 0.78, roughness: 0.28 },
  gold: { color: 0xd4a953, metalness: 0.85, roughness: 0.22 },
  bronze: { color: 0x4a382c, metalness: 0.75, roughness: 0.32 },
  pearl: { color: 0xe8edf2, metalness: 0.35, roughness: 0.25 },
};

const SYSTEM_DEFAULT_MODE: Record<ProductSystemId, WindowMode> = {
  sliding: 'slide',
  casement: 'casement',
  'sliding-folding': 'slide',
  'tilt-turn': 'tilt',
  handrails: 'closed',
  'patch-fittings': 'casement',
};

export const Winora3DWindow: React.FC<Winora3DWindowProps> = ({
  initialMode = 'slide',
  finish = 'obsidian',
  systemType = 'sliding',
  showControls = true,
  className = 'w-full h-[500px] md:h-[600px]',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mode, setMode] = useState<WindowMode>(initialMode);
  const [lighting, setLighting] = useState<LightingMode>('golden');
  const [activeFinish, setActiveFinish] = useState<FrameFinish>(finish);

  const stateRef = useRef({ mode, lighting, activeFinish, systemType });
  useEffect(() => {
    stateRef.current = { mode, lighting, activeFinish, systemType };
  }, [mode, lighting, activeFinish, systemType]);

  useEffect(() => {
    setActiveFinish(finish);
  }, [finish]);

  useEffect(() => {
    if (systemType) {
      setMode(SYSTEM_DEFAULT_MODE[systemType]);
    }
  }, [systemType]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.35, 0.18, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe0a8, 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6ea8ff, 1.25);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xe6bd6b, 0.9, 14);
    fillLight.position.set(0, -2.5, 3.5);
    scene.add(fillLight);

    // 3. Shared Materials
    const frameMat = new THREE.MeshStandardMaterial({
      ...FINISH_COLORS[stateRef.current.activeFinish],
    });
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xe6bd6b,
      metalness: 0.9,
      roughness: 0.18,
    });
    const gasketMat = new THREE.MeshStandardMaterial({
      color: 0x090d14,
      metalness: 0.1,
      roughness: 0.85,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xb8dcff,
      metalness: 0.05,
      roughness: 0.06,
      transmission: 0.78,
      transparent: true,
      opacity: 0.44,
      ior: 1.52,
      reflectivity: 0.9,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.2,
    });

    // 4. Root Assembly
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- A) Standard Architectural Window/Door Assembly (Sliding, Casement, Tilt & Turn) ---
    const windowGroup = new THREE.Group();
    rootGroup.add(windowGroup);

    const outerFrame = new THREE.Group();
    const frameThickness = 0.14;
    const frameDepth = 0.28;
    const totalW = 3.8;
    const totalH = 2.6;

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(totalW, frameThickness, frameDepth), frameMat);
    topBar.position.y = totalH / 2 - frameThickness / 2;
    const bottomBar = new THREE.Mesh(
      new THREE.BoxGeometry(totalW, frameThickness, frameDepth),
      frameMat
    );
    bottomBar.position.y = -totalH / 2 + frameThickness / 2;
    const leftBar = new THREE.Mesh(
      new THREE.BoxGeometry(frameThickness, totalH, frameDepth),
      frameMat
    );
    leftBar.position.x = -totalW / 2 + frameThickness / 2;
    const rightBar = new THREE.Mesh(
      new THREE.BoxGeometry(frameThickness, totalH, frameDepth),
      frameMat
    );
    rightBar.position.x = totalW / 2 - frameThickness / 2;

    const railTrack = new THREE.Mesh(
      new THREE.BoxGeometry(totalW - 0.2, 0.032, 0.055),
      goldAccentMat
    );
    railTrack.position.set(0, -totalH / 2 + frameThickness + 0.015, 0.04);

    outerFrame.add(topBar, bottomBar, leftBar, rightBar, railTrack);
    windowGroup.add(outerFrame);

    const buildSash = (w: number, h: number) => {
      const sash = new THREE.Group();
      const sThick = 0.09;
      const sDepth = 0.11;

      const t = new THREE.Mesh(new THREE.BoxGeometry(w, sThick, sDepth), frameMat);
      t.position.y = h / 2 - sThick / 2;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, sThick, sDepth), frameMat);
      b.position.y = -h / 2 + sThick / 2;
      const l = new THREE.Mesh(new THREE.BoxGeometry(sThick, h, sDepth), frameMat);
      l.position.x = -w / 2 + sThick / 2;
      const r = new THREE.Mesh(new THREE.BoxGeometry(sThick, h, sDepth), frameMat);
      r.position.x = w / 2 - sThick / 2;

      const gasket = new THREE.Mesh(
        new THREE.BoxGeometry(w - sThick * 1.6, h - sThick * 1.6, 0.03),
        gasketMat
      );

      const glassOuter = new THREE.Mesh(
        new THREE.BoxGeometry(w - sThick * 1.8, h - sThick * 1.8, 0.025),
        glassMat
      );
      glassOuter.position.z = 0.022;

      const glassInner = new THREE.Mesh(
        new THREE.BoxGeometry(w - sThick * 1.8, h - sThick * 1.8, 0.025),
        glassMat
      );
      glassInner.position.z = -0.022;

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.06), goldAccentMat);
      handle.position.set(-w / 2 + 0.09, 0, 0.08);

      sash.add(t, b, l, r, gasket, glassOuter, glassInner, handle);
      return { sash, gasket, glassOuter, glassInner };
    };

    const sashW = (totalW - frameThickness * 2) / 2 + 0.05;
    const sashH = totalH - frameThickness * 2 - 0.02;

    const leftPanel = buildSash(sashW, sashH);
    leftPanel.sash.position.set(-sashW / 2 + 0.02, 0, -0.05);
    windowGroup.add(leftPanel.sash);

    const casementPivot = new THREE.Group();
    casementPivot.position.set(totalW / 2 - frameThickness, 0, 0.06);
    windowGroup.add(casementPivot);

    const tiltPivot = new THREE.Group();
    tiltPivot.position.set(-sashW / 2, -sashH / 2, 0);
    casementPivot.add(tiltPivot);

    const rightPanel = buildSash(sashW, sashH);
    rightPanel.sash.position.set(0, sashH / 2, 0);
    tiltPivot.add(rightPanel.sash);

    // Exploded Callout Anchor Meshes (invisible markers for 3D->2D badge tracking)
    const anchorOuter = new THREE.Object3D();
    anchorOuter.position.set(-1.35, 1.05, 0);
    outerFrame.add(anchorOuter);

    const anchorGasket = new THREE.Object3D();
    anchorGasket.position.set(0.25, 0.72, 0);
    rightPanel.gasket.add(anchorGasket);

    const anchorGlass = new THREE.Object3D();
    anchorGlass.position.set(0.15, -0.35, 0);
    rightPanel.glassOuter.add(anchorGlass);

    const anchorRail = new THREE.Object3D();
    anchorRail.position.set(0.8, 0.02, 0.05);
    railTrack.add(anchorRail);

    // --- B) Bi-Fold Concertina Assembly ---
    const bifoldGroup = new THREE.Group();
    bifoldGroup.visible = false;
    rootGroup.add(bifoldGroup);

    const bfOuterTop = new THREE.Mesh(
      new THREE.BoxGeometry(totalW, 0.13, 0.26),
      frameMat
    );
    bfOuterTop.position.y = totalH / 2 - 0.065;
    const bfOuterBot = new THREE.Mesh(
      new THREE.BoxGeometry(totalW, 0.08, 0.26),
      goldAccentMat
    );
    bfOuterBot.position.y = -totalH / 2 + 0.04;
    const bfOuterLeft = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, totalH, 0.26),
      frameMat
    );
    bfOuterLeft.position.x = -totalW / 2 + 0.065;
    const bfOuterRight = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, totalH, 0.26),
      frameMat
    );
    bfOuterRight.position.x = totalW / 2 - 0.065;
    bifoldGroup.add(bfOuterTop, bfOuterBot, bfOuterLeft, bfOuterRight);

    const leafW = (totalW - 0.26) / 3;
    const leafH = totalH - 0.21;
    const bfLeaf1Pivot = new THREE.Group();
    bfLeaf1Pivot.position.set(-totalW / 2 + 0.13, 0, 0);
    bifoldGroup.add(bfLeaf1Pivot);
    const bfLeaf1 = buildSash(leafW, leafH);
    bfLeaf1.sash.position.set(leafW / 2, 0, 0);
    bfLeaf1Pivot.add(bfLeaf1.sash);

    const bfLeaf2Pivot = new THREE.Group();
    bfLeaf2Pivot.position.set(leafW, 0, 0);
    bfLeaf1Pivot.add(bfLeaf2Pivot);
    const bfLeaf2 = buildSash(leafW, leafH);
    bfLeaf2.sash.position.set(leafW / 2, 0, 0);
    bfLeaf2Pivot.add(bfLeaf2.sash);

    const bfLeaf3Pivot = new THREE.Group();
    bfLeaf3Pivot.position.set(leafW, 0, 0);
    bfLeaf2Pivot.add(bfLeaf3Pivot);
    const bfLeaf3 = buildSash(leafW, leafH);
    bfLeaf3.sash.position.set(leafW / 2, 0, 0);
    bfLeaf3Pivot.add(bfLeaf3.sash);

    // --- C) SS & Aluminium Handrails Assembly ---
    const handrailGroup = new THREE.Group();
    handrailGroup.visible = false;
    rootGroup.add(handrailGroup);

    const baseShoe = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 0.22), frameMat);
    baseShoe.position.y = -0.95;
    const topCapRail = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.08, 0.12), goldAccentMat);
    topCapRail.position.y = 0.65;
    const balustradeGlass = new THREE.Mesh(new THREE.BoxGeometry(3.72, 1.5, 0.05), glassMat);
    balustradeGlass.position.y = -0.1;

    const postOffsets = [-1.75, 0, 1.75];
    postOffsets.forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.65, 0.09), steelMat);
      post.position.set(px, -0.15, -0.07);
      const spigot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), goldAccentMat);
      spigot.position.set(px, -0.82, 0);
      handrailGroup.add(post, spigot);
    });
    handrailGroup.add(baseShoe, topCapRail, balustradeGlass);

    // --- D) Frameless Patch Fittings Door Assembly ---
    const patchGroup = new THREE.Group();
    patchGroup.visible = false;
    rootGroup.add(patchGroup);

    const patchGlassFixed = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.45, 0.04), glassMat);
    patchGlassFixed.position.set(-0.82, 0, -0.02);
    const patchDoorPivot = new THREE.Group();
    patchDoorPivot.position.set(1.52, 0, 0.02);
    patchGroup.add(patchGlassFixed, patchDoorPivot);

    const patchDoorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.42, 0.04), glassMat);
    patchDoorGlass.position.set(-0.71, 0, 0);
    const topPatch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.09), goldAccentMat);
    topPatch.position.set(-0.16, 1.15, 0);
    const bottomPatch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.09), goldAccentMat);
    bottomPatch.position.set(-0.16, -1.15, 0);
    const pullBar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 16), steelMat);
    pullBar.position.set(-1.24, 0, 0.09);
    const patchLock = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), goldAccentMat);
    patchLock.position.set(-1.31, -1.14, 0);
    patchDoorPivot.add(patchDoorGlass, topPatch, bottomPatch, pullBar, patchLock);

    // 5. Drag-to-Orbit Interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.22;
    let targetRotX = 0.06;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.006;
      targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + (e.clientY - prevY) * 0.005));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 6. Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // 7. Animation Loop
    let animId = 0;
    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();
    const anchors = [anchorOuter, anchorGasket, anchorGlass, anchorRail];

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { mode: m, lighting: l, activeFinish: f, systemType: sys } = stateRef.current;

      // Toggle visible assembly per product system
      const isBifold = sys === 'sliding-folding';
      const isHandrail = sys === 'handrails';
      const isPatch = sys === 'patch-fittings';
      const isStandardWindow = !isBifold && !isHandrail && !isPatch;

      windowGroup.visible = isStandardWindow;
      bifoldGroup.visible = isBifold;
      handrailGroup.visible = isHandrail;
      patchGroup.visible = isPatch;

      // Smooth Finish Color Transition
      const targetFinish = FINISH_COLORS[f];
      frameMat.color.lerp(new THREE.Color(targetFinish.color), 0.08);
      frameMat.metalness = THREE.MathUtils.lerp(frameMat.metalness, targetFinish.metalness, 0.08);
      frameMat.roughness = THREE.MathUtils.lerp(frameMat.roughness, targetFinish.roughness, 0.08);

      // Lighting Transition (Golden Hour vs Midnight Blue)
      const targetKeyColor =
        l === 'golden' ? new THREE.Color(0xffd996) : new THREE.Color(0x7ab2ff);
      const targetKeyIntensity = l === 'golden' ? 2.5 : 1.7;
      keyLight.color.lerp(targetKeyColor, 0.06);
      keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, targetKeyIntensity, 0.06);

      // Standard Window Kinematics
      const targetSlideX = m === 'slide' ? -sashW * 0.78 : 0;
      const targetCasementY = m === 'casement' ? 1.15 : 0;
      const targetTiltX = m === 'tilt' ? -0.32 : 0;
      const explodeFactor = m === 'exploded' ? 1 : 0;

      rightPanel.sash.position.x = THREE.MathUtils.lerp(rightPanel.sash.position.x, targetSlideX, 0.08);
      casementPivot.rotation.y = THREE.MathUtils.lerp(casementPivot.rotation.y, targetCasementY, 0.08);
      tiltPivot.rotation.x = THREE.MathUtils.lerp(tiltPivot.rotation.x, targetTiltX, 0.08);

      outerFrame.position.z = THREE.MathUtils.lerp(
        outerFrame.position.z,
        -0.45 * explodeFactor,
        0.08
      );
      rightPanel.gasket.position.z = THREE.MathUtils.lerp(
        rightPanel.gasket.position.z,
        0.28 * explodeFactor,
        0.08
      );
      rightPanel.glassOuter.position.z = THREE.MathUtils.lerp(
        rightPanel.glassOuter.position.z,
        0.022 + 0.62 * explodeFactor,
        0.08
      );
      rightPanel.glassInner.position.z = THREE.MathUtils.lerp(
        rightPanel.glassInner.position.z,
        -0.022 - 0.35 * explodeFactor,
        0.08
      );

      // Bi-Fold Kinematics
      const bfFold = m === 'slide' || m === 'casement' ? 1.15 : 0;
      bfLeaf1Pivot.rotation.y = THREE.MathUtils.lerp(bfLeaf1Pivot.rotation.y, bfFold, 0.08);
      bfLeaf2Pivot.rotation.y = THREE.MathUtils.lerp(bfLeaf2Pivot.rotation.y, -bfFold * 1.9, 0.08);
      bfLeaf3Pivot.rotation.y = THREE.MathUtils.lerp(bfLeaf3Pivot.rotation.y, bfFold * 1.75, 0.08);

      // Handrail Exploded Separation
      topCapRail.position.y = THREE.MathUtils.lerp(
        topCapRail.position.y,
        0.65 + 0.35 * explodeFactor,
        0.08
      );
      balustradeGlass.position.z = THREE.MathUtils.lerp(
        balustradeGlass.position.z,
        0.38 * explodeFactor,
        0.08
      );

      // Patch Door Kinematics
      const patchSwing = m === 'casement' || m === 'slide' ? 0.92 : 0;
      patchDoorPivot.rotation.y = THREE.MathUtils.lerp(
        patchDoorPivot.rotation.y,
        patchSwing,
        0.08
      );
      topPatch.position.y = THREE.MathUtils.lerp(
        topPatch.position.y,
        1.15 + 0.25 * explodeFactor,
        0.08
      );

      // Gentle Floating + Orbit Damping
      rootGroup.position.y = Math.sin(t * 1.1) * 0.04;
      rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08);
      rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08);

      renderer.render(scene, camera);

      // Update 3D-tracked callout badges in Exploded 3D mode (DOM transform only, zero React re-renders)
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const showBadges = isStandardWindow && m === 'exploded';
      anchors.forEach((anchor, idx) => {
        const badgeEl = badgeRefs.current[idx];
        if (!badgeEl) return;
        if (!showBadges) {
          badgeEl.style.opacity = '0';
          badgeEl.style.pointerEvents = 'none';
          return;
        }
        anchor.getWorldPosition(tmpVec);
        tmpVec.project(camera);
        const sx = (tmpVec.x * 0.5 + 0.5) * cw;
        const sy = (-tmpVec.y * 0.5 + 0.5) * ch;
        badgeEl.style.opacity = '1';
        badgeEl.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
      });
    };
    animate();

    // 8. Strict Cleanup
    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      frameMat.dispose();
      goldAccentMat.dispose();
      gasketMat.dispose();
      glassMat.dispose();
      steelMat.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, []);

  const modes: { id: WindowMode; label: string }[] = [
    { id: 'slide', label: 'Slide Open' },
    { id: 'casement', label: 'Casement 90°' },
    { id: 'tilt', label: 'Tilt & Turn' },
    { id: 'exploded', label: 'Exploded 3D' },
    { id: 'closed', label: 'Reset' },
  ];

  const explodedCallouts = [
    { label: 'Thermal Break Frame', sub: 'Multi-Chamber Profile' },
    { label: 'EPDM Gasket', sub: '-42dB Acoustic Seal' },
    { label: 'Low-E DGU Glass', sub: 'Double Glazed Unit' },
    { label: 'Anodized Rail', sub: 'Champagne Gold Track' },
  ];

  return (
    <div className={`relative select-none ${className}`}>
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* 3D-Tracked Callout Badges for Exploded Mode */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {explodedCallouts.map((c, idx) => (
          <div
            key={c.label}
            ref={(el) => {
              badgeRefs.current[idx] = el;
            }}
            style={{ opacity: 0 }}
            className="absolute left-0 top-0 transition-opacity duration-300"
          >
            <div className="flex items-center gap-2 rounded-full border border-[#e6bd6b]/55 bg-[#08111f]/90 px-3 py-1.5 backdrop-blur-md shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
              <span className="h-2 w-2 rounded-full bg-[#e6bd6b] shadow-[0_0_8px_#e6bd6b]" />
              <div className="leading-tight whitespace-nowrap">
                <p className="text-[11px] font-semibold text-[#f3d289]">{c.label}</p>
                <p className="text-[9px] text-slate-400">{c.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Drag Hint */}
      <div className="pointer-events-none absolute top-3 right-4 hidden sm:flex items-center gap-1.5 rounded-full border border-white/10 bg-[#08111f]/60 px-3 py-1 text-[11px] text-slate-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e6bd6b]" />
        Drag to Orbit 3D
      </div>

      {showControls && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-2xl sm:rounded-full bg-[#08111f]/80 backdrop-blur-xl border border-white/15 shadow-2xl w-[94%] sm:w-auto max-w-[96%]">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-wide transition-all ${
                mode === m.id
                  ? 'bg-[#e6bd6b] text-[#08111f] font-semibold shadow-[0_0_16px_rgba(230,189,107,0.45)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {m.label}
            </button>
          ))}

          <div className="h-4 w-px bg-white/15 mx-1 hidden sm:block" />

          <button
            type="button"
            onClick={() => setLighting((prev) => (prev === 'golden' ? 'midnight' : 'golden'))}
            className="px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-[#e6bd6b] border border-[#e6bd6b]/40 hover:bg-[#e6bd6b]/15 transition-all"
          >
            {lighting === 'golden' ? '☀ Golden Hour' : '☾ Midnight Blue'}
          </button>
        </div>
      )}
    </div>
  );
};
