import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useExperience } from '../../context/ExperienceContext';
import { useIsCoarsePointer } from '../../hooks/useIsCoarsePointer';

export const Hero3DFacade: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { heroMode, lightingMood, xrayMode } = useExperience();
  const isCoarse = useIsCoarsePointer();

  const stateRef = useRef({ heroMode, lightingMood, xrayMode });
  useEffect(() => {
    stateRef.current = { heroMode, lightingMood, xrayMode };
  }, [heroMode, lightingMood, xrayMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050a14, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(1.2, 1.55, 8.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x8aa4d6, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf6d58e, 1.9);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const rimBack = new THREE.PointLight(0x3b82f6, 1.45, 24);
    rimBack.position.set(-5, 3, -4);
    scene.add(rimBack);

    const mouseLight = new THREE.PointLight(0xf6d58e, 2.3, 16);
    mouseLight.position.set(2, 2, 4);
    scene.add(mouseLight);

    // Architectural Reflection Grid Floor
    const grid = new THREE.GridHelper(28, 36, 0xd4a13e, 0x162440);
    grid.position.y = -2.2;
    (grid.material as THREE.Material).opacity = 0.28;
    (grid.material as THREE.Material).transparent = true;
    scene.add(grid);

    // Multi-Panel Luxury Glass Facade
    const facadeGroup = new THREE.Group();
    facadeGroup.position.set(1.85, 0.1, 0);
    facadeGroup.rotation.y = -0.22;
    scene.add(facadeGroup);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x101827,
      metalness: 0.88,
      roughness: 0.24,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf6d58e,
      metalness: 0.94,
      roughness: 0.18,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      metalness: 0.12,
      roughness: 0.06,
      transparent: true,
      opacity: 0.28,
      reflectivity: 0.95,
    });

    const outerTop = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.16, 0.26), frameMat);
    outerTop.position.set(0, 2.2, 0);
    const outerBot = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.16, 0.26), frameMat);
    outerBot.position.set(0, -2.2, 0);
    const outerL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.56, 0.26), frameMat);
    outerL.position.set(-3.12, 0, 0);
    const outerR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.56, 0.26), frameMat);
    outerR.position.set(3.12, 0, 0);
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(6.42, 0.035, 0.28), goldMat);
    goldTrim.position.set(0, 2.11, 0);
    const goldTrack = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.03, 0.06), goldMat);
    goldTrack.position.set(0, -2.11, 0.04);

    facadeGroup.add(outerTop, outerBot, outerL, outerR, goldTrim, goldTrack);

    const buildDoorPanel = (w: number, h: number, withHandle = true) => {
      const g = new THREE.Group();
      const t = 0.08;
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, t, 0.1), frameMat);
      top.position.y = h / 2 - t / 2;
      const bot = new THREE.Mesh(new THREE.BoxGeometry(w, t, 0.1), frameMat);
      bot.position.y = -h / 2 + t / 2;
      const left = new THREE.Mesh(new THREE.BoxGeometry(t, h, 0.1), frameMat);
      left.position.x = -w / 2 + t / 2;
      const right = new THREE.Mesh(new THREE.BoxGeometry(t, h, 0.1), frameMat);
      right.position.x = w / 2 - t / 2;
      const pane = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2, h - t * 2, 0.025), glassMat);
      g.add(top, bot, left, right, pane);

      if (withHandle) {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.72, 0.15), goldMat);
        handle.position.set(w / 2 - 0.16, 0, 0.04);
        g.add(handle);
      }
      return g;
    };

    const panelLeft = buildDoorPanel(2.02, 4.18, true);
    panelLeft.position.set(-2.02, 0, 0.06);

    const pivotMid = new THREE.Group();
    pivotMid.position.set(-1.01, 0, 0);
    const panelMid = buildDoorPanel(2.02, 4.18, true);
    panelMid.position.set(1.01, 0, 0);
    pivotMid.add(panelMid);

    const panelRight = buildDoorPanel(2.02, 4.18, false);
    panelRight.position.set(2.02, 0, -0.06);

    facadeGroup.add(panelLeft, pivotMid, panelRight);

    // Volumetric Golden Dust Particles
    const pCount = isCoarse ? 80 : 220;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 18;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf6d58e,
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse Parallax + Drag-to-Orbit
    const mouseNorm = { x: 0, y: 0 };
    let isDragging = false;
    let prevX = 0;
    let targetFacadeRotY = -0.22;

    const onWindowMouseMove = (e: MouseEvent) => {
      mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNorm.y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (isDragging) {
        targetFacadeRotY += (e.clientX - prevX) * 0.005;
        prevX = e.clientX;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('mousemove', onWindowMouseMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { heroMode: mode, lightingMood: mood, xrayMode: xray } = stateRef.current;

      // Wireframe X-Ray toggle
      frameMat.wireframe = xray;
      goldMat.wireframe = xray;
      glassMat.wireframe = xray;

      // Smooth Lighting Mood transition
      const moodConfig =
        mood === 'midnight'
          ? { key: 0x60a5fa, int: 1.35, amb: 0x1e3a8a, fog: 0x020611 }
          : mood === 'daylight'
          ? { key: 0xffffff, int: 2.3, amb: 0xdbeafe, fog: 0x0e1b33 }
          : { key: 0xf6d58e, int: 1.9, amb: 0x8aa4d6, fog: 0x050a14 };

      keyLight.color.lerp(new THREE.Color(moodConfig.key), 0.06);
      keyLight.intensity = THREE.MathUtils.lerp(keyLight.intensity, moodConfig.int, 0.06);
      ambientLight.color.lerp(new THREE.Color(moodConfig.amb), 0.06);
      (scene.fog as THREE.FogExp2).color.lerp(new THREE.Color(moodConfig.fog), 0.06);

      // Camera mouse parallax & golden light tracking
      const baseX = window.innerWidth < 1024 ? 0.4 : 1.2;
      camera.position.x += (baseX + mouseNorm.x * 0.65 - camera.position.x) * 0.05;
      camera.position.y += (1.55 + mouseNorm.y * 0.4 - camera.position.y) * 0.05;
      camera.lookAt(window.innerWidth < 1024 ? 0.5 : 1.4, 0, 0);

      mouseLight.position.x = 2 + mouseNorm.x * 4.5;
      mouseLight.position.y = 1.5 + mouseNorm.y * 3;
      particles.rotation.y = t * 0.04;

      facadeGroup.position.x = THREE.MathUtils.lerp(
        facadeGroup.position.x,
        window.innerWidth < 1024 ? 0.2 : 1.85,
        0.08
      );
      facadeGroup.rotation.y = THREE.MathUtils.lerp(
        facadeGroup.rotation.y,
        targetFacadeRotY + mouseNorm.x * 0.08,
        0.06
      );

      // Mechanism continuous harmonic wave
      const wave = (Math.sin(t * 1.15) + 1) * 0.5;
      panelLeft.position.x +=
        ((mode === 'slide' ? -2.02 + wave * 1.7 : -2.02) - panelLeft.position.x) * 0.08;
      pivotMid.rotation.y +=
        ((mode === 'casement' ? -wave * 1.2 : mode === 'bifold' ? -wave * 1.0 : 0) -
          pivotMid.rotation.y) *
        0.08;
      panelLeft.rotation.y +=
        ((mode === 'bifold' ? wave * 0.95 : 0) - panelLeft.rotation.y) * 0.08;
      panelMid.rotation.x += ((mode === 'tilt' ? -wave * 0.28 : 0) - panelMid.rotation.x) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('mousemove', onWindowMouseMove);
      window.removeEventListener('pointerup', onPointerUp);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) obj.geometry.dispose();
      });
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      pGeo.dispose();
      pMat.dispose();
      frameMat.dispose();
      goldMat.dispose();
      glassMat.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, [isCoarse]);

  return (
    <div
      ref={containerRef}
      className="drag-3d-zone absolute inset-0 z-0 cursor-grab active:cursor-grabbing"
    />
  );
};
