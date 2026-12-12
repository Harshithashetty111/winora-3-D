import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ProfileWireframeScene: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 240);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Multi-chamber extruded aluminium thermal-break cross-section geometry
    const outerShape = new THREE.Shape();
    outerShape.moveTo(-1.4, -1.2);
    outerShape.lineTo(1.4, -1.2);
    outerShape.lineTo(1.4, -0.4);
    outerShape.lineTo(0.8, -0.4);
    outerShape.lineTo(0.8, 0.6);
    outerShape.lineTo(1.25, 0.6);
    outerShape.lineTo(1.25, 1.25);
    outerShape.lineTo(-1.25, 1.25);
    outerShape.lineTo(-1.25, 0.55);
    outerShape.lineTo(-0.75, 0.55);
    outerShape.lineTo(-0.75, -0.45);
    outerShape.lineTo(-1.4, -0.45);
    outerShape.closePath();

    const hole1 = new THREE.Path();
    hole1.moveTo(-0.55, -0.95);
    hole1.lineTo(0.55, -0.95);
    hole1.lineTo(0.55, -0.25);
    hole1.lineTo(-0.55, -0.25);
    hole1.closePath();
    outerShape.holes.push(hole1);

    const hole2 = new THREE.Path();
    hole2.moveTo(-0.55, 0.05);
    hole2.lineTo(0.55, 0.05);
    hole2.lineTo(0.55, 0.95);
    hole2.lineTo(-0.55, 0.95);
    hole2.closePath();
    outerShape.holes.push(hole2);

    const extrudeGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 2.2,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 2,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
    extrudeGeo.center();

    const wireGeo = new THREE.EdgesGeometry(extrudeGeo, 18);
    const goldWireMat = new THREE.LineBasicMaterial({
      color: 0xe6bd6b,
      transparent: true,
      opacity: 0.55,
    });
    const bodyMat = new THREE.MeshBasicMaterial({
      color: 0x0f2442,
      transparent: true,
      opacity: 0.25,
    });

    const mesh = new THREE.Mesh(extrudeGeo, bodyMat);
    const edges = new THREE.LineSegments(wireGeo, goldWireMat);
    group.add(mesh, edges);

    // Subtle secondary glass plane
    const paneGeo = new THREE.BoxGeometry(0.1, 2.1, 2.35);
    const paneEdgesGeo = new THREE.EdgesGeometry(paneGeo);
    const paneEdgesMat = new THREE.LineBasicMaterial({
      color: 0x7ab2ff,
      transparent: true,
      opacity: 0.35,
    });
    const pane = new THREE.LineSegments(paneEdgesGeo, paneEdgesMat);
    pane.position.set(0, 0.85, 0);
    group.add(pane);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.22;
      group.rotation.x = 0.28 + Math.sin(t * 0.4) * 0.12;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      extrudeGeo.dispose();
      wireGeo.dispose();
      paneGeo.dispose();
      paneEdgesGeo.dispose();
      goldWireMat.dispose();
      bodyMat.dispose();
      paneEdgesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
};
