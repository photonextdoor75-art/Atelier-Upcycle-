import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface InfrastructureNode {
  gridX: number;
  gridZ: number;
  baseX: number;
  baseZ: number;
  isCore?: boolean;
}

export const Sovereign3DHero: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFallbackActive(true);
      return;
    }

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06080f, 0.055);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 4.4, 11.2);
    camera.lookAt(0, -0.4, 0);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.x = 0.08;
    rootGroup.position.y = -0.7;
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Topographic Network Grid (22 x 22 vertices)
    const cols = 22;
    const rows = 22;
    const spacing = 0.85;
    const totalPoints = cols * rows;
    const halfW = ((cols - 1) * spacing) / 2;
    const halfD = ((rows - 1) * spacing) / 2;

    const pointPositions = new Float32Array(totalPoints * 3);
    const pointColors = new Float32Array(totalPoints * 3);

    const blueColor = new THREE.Color(0x3b82f6);
    const slateColor = new THREE.Color(0x334155);
    const goldColor = new THREE.Color(0xc8a86b);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = c * spacing - halfW;
        const z = r * spacing - halfD;
        pointPositions[idx * 3] = x;
        pointPositions[idx * 3 + 1] = 0;
        pointPositions[idx * 3 + 2] = z;

        const distFromCenter = Math.hypot(x, z) / 10;
        const cMix = slateColor.clone().lerp(blueColor, Math.max(0.15, 1 - distFromCenter));
        pointColors[idx * 3] = cMix.r;
        pointColors[idx * 3 + 1] = cMix.g;
        pointColors[idx * 3 + 2] = cMix.b;
      }
    }

    const pointsGeo = new THREE.BufferGeometry();
    const pointPosAttr = new THREE.BufferAttribute(pointPositions, 3);
    pointsGeo.setAttribute('position', pointPosAttr);
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(pointColors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.065,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const gridPoints = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(gridPoints);
    disposables.push(pointsGeo, pointsMat);

    // 2. Interconnected Grid Edges (horizontal + vertical + subtle diagonals)
    const edgeIndices: number[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (c < cols - 1) {
          edgeIndices.push(idx, idx + 1);
        }
        if (r < rows - 1) {
          edgeIndices.push(idx, idx + cols);
        }
      }
    }

    const gridLinesGeo = new THREE.BufferGeometry();
    gridLinesGeo.setAttribute('position', pointPosAttr);
    gridLinesGeo.setIndex(edgeIndices);

    const gridLinesMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const gridLines = new THREE.LineSegments(gridLinesGeo, gridLinesMat);
    rootGroup.add(gridLines);
    disposables.push(gridLinesGeo, gridLinesMat);

    // 3. Central Sovereign Golden Node + 6 Peripheral Blue Infrastructure Nodes
    const nodesConfig: InfrastructureNode[] = [
      { gridX: 11, gridZ: 10, baseX: 11 * spacing - halfW, baseZ: 10 * spacing - halfD, isCore: true },
      { gridX: 5, gridZ: 6, baseX: 5 * spacing - halfW, baseZ: 6 * spacing - halfD },
      { gridX: 16, gridZ: 6, baseX: 16 * spacing - halfW, baseZ: 6 * spacing - halfD },
      { gridX: 4, gridZ: 13, baseX: 4 * spacing - halfW, baseZ: 13 * spacing - halfD },
      { gridX: 17, gridZ: 13, baseX: 17 * spacing - halfW, baseZ: 13 * spacing - halfD },
      { gridX: 8, gridZ: 16, baseX: 8 * spacing - halfW, baseZ: 16 * spacing - halfD },
      { gridX: 14, gridZ: 15, baseX: 14 * spacing - halfW, baseZ: 15 * spacing - halfD },
    ];

    const coreGeo = new THREE.OctahedronGeometry(0.18, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: goldColor,
      transparent: true,
      opacity: 0.95,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    const coreHaloGeo = new THREE.RingGeometry(0.28, 0.31, 32);
    const coreHaloMat = new THREE.MeshBasicMaterial({
      color: goldColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const coreHalo = new THREE.Mesh(coreHaloGeo, coreHaloMat);
    coreHalo.rotation.x = -Math.PI / 2;
    rootGroup.add(coreHalo);
    disposables.push(coreHaloGeo, coreHaloMat);

    const blueNodeGeo = new THREE.SphereGeometry(0.095, 16, 16);
    const blueNodeMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.92,
    });
    disposables.push(blueNodeGeo, blueNodeMat);

    const nodeMeshes: THREE.Mesh[] = [coreMesh];
    for (let i = 1; i < nodesConfig.length; i++) {
      const m = new THREE.Mesh(blueNodeGeo, blueNodeMat);
      rootGroup.add(m);
      nodeMeshes.push(m);
    }

    // Luminous connecting beams from the central golden node to the 6 blue nodes
    const beamCount = nodesConfig.length - 1;
    const beamPositions = new Float32Array(beamCount * 2 * 3);
    const beamColors = new Float32Array(beamCount * 2 * 3);
    for (let i = 0; i < beamCount; i++) {
      beamColors[i * 6 + 0] = goldColor.r;
      beamColors[i * 6 + 1] = goldColor.g;
      beamColors[i * 6 + 2] = goldColor.b;
      beamColors[i * 6 + 3] = blueColor.r;
      beamColors[i * 6 + 4] = blueColor.g;
      beamColors[i * 6 + 5] = blueColor.b;
    }

    const beamsGeo = new THREE.BufferGeometry();
    const beamPosAttr = new THREE.BufferAttribute(beamPositions, 3);
    beamsGeo.setAttribute('position', beamPosAttr);
    beamsGeo.setAttribute('color', new THREE.BufferAttribute(beamColors, 3));

    const beamsMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const beamsMesh = new THREE.LineSegments(beamsGeo, beamsMat);
    rootGroup.add(beamsMesh);
    disposables.push(beamsGeo, beamsMat);

    // Subtle pointer parallax & scroll opacity fade
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;
    let targetScrollFade = 1;
    let currentScrollFade = 1;
    let contextLost = false;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetParallaxX = THREE.MathUtils.clamp(nx * 0.45, -0.45, 0.45);
      targetParallaxY = THREE.MathUtils.clamp(ny * 0.25, -0.25, 0.25);
    };

    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      targetScrollFade = THREE.MathUtils.clamp(1 - window.scrollY / (vh * 0.85), 0.08, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setFallbackActive(true);
    };

    const handleContextRestored = () => {
      contextLost = false;
      setFallbackActive(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const waveHeightAt = (x: number, z: number, t: number) =>
      Math.sin(x * 0.38 + t * 0.55) * 0.36 +
      Math.cos(z * 0.42 - t * 0.45) * 0.28 +
      Math.sin((x + z) * 0.25 + t * 0.35) * 0.16;

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed || contextLost) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      currentParallaxX = THREE.MathUtils.damp(currentParallaxX, targetParallaxX, 3.8, delta);
      currentParallaxY = THREE.MathUtils.damp(currentParallaxY, targetParallaxY, 3.8, delta);
      currentScrollFade = THREE.MathUtils.damp(currentScrollFade, targetScrollFade, 5, delta);

      // Update wave elevation across grid points (reusing typed array, zero GC)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const x = pointPositions[idx * 3];
          const z = pointPositions[idx * 3 + 2];
          pointPositions[idx * 3 + 1] = waveHeightAt(x, z, elapsed);
        }
      }
      pointPosAttr.needsUpdate = true;

      // Position sovereign core node & peripheral blue nodes on wave surface
      const coreCfg = nodesConfig[0];
      const coreY = waveHeightAt(coreCfg.baseX, coreCfg.baseZ, elapsed) + 0.45;
      coreMesh.position.set(coreCfg.baseX, coreY, coreCfg.baseZ);
      coreMesh.rotation.y = elapsed * 0.6;
      coreHalo.position.set(coreCfg.baseX, coreY - 0.15, coreCfg.baseZ);
      const pulseScale = 1 + Math.sin(elapsed * 1.4) * 0.08;
      coreHalo.scale.set(pulseScale, pulseScale, 1);

      for (let i = 1; i < nodesConfig.length; i++) {
        const cfg = nodesConfig[i];
        const ny = waveHeightAt(cfg.baseX, cfg.baseZ, elapsed) + 0.14;
        nodeMeshes[i].position.set(cfg.baseX, ny, cfg.baseZ);

        const bIdx = (i - 1) * 6;
        beamPositions[bIdx + 0] = coreCfg.baseX;
        beamPositions[bIdx + 1] = coreY;
        beamPositions[bIdx + 2] = coreCfg.baseZ;
        beamPositions[bIdx + 3] = cfg.baseX;
        beamPositions[bIdx + 4] = ny;
        beamPositions[bIdx + 5] = cfg.baseZ;
      }
      beamPosAttr.needsUpdate = true;

      // Apply scroll fade + subtle parallax
      pointsMat.opacity = 0.72 * currentScrollFade;
      gridLinesMat.opacity = 0.16 * currentScrollFade;
      beamsMat.opacity = 0.68 * currentScrollFade;
      coreMat.opacity = 0.95 * currentScrollFade;
      coreHaloMat.opacity = 0.55 * currentScrollFade;
      blueNodeMat.opacity = 0.92 * currentScrollFade;

      rootGroup.rotation.y = currentParallaxX * 0.16;
      rootGroup.rotation.x = 0.08 + currentParallaxY * 0.12;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center pointer-events-none opacity-45" aria-hidden="true">
        <svg viewBox="0 0 800 400" className="w-full h-full object-cover" fill="none">
          <path d="M50 320 L250 180 L400 220 L560 150 L740 280" stroke="#3B82F6" strokeOpacity="0.4" strokeWidth="1" />
          <path d="M120 260 L400 220 L660 210" stroke="#C8A86B" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="400" cy="220" r="6" fill="#C8A86B" />
          <circle cx="250" cy="180" r="4" fill="#3B82F6" />
          <circle cx="560" cy="150" r="4" fill="#3B82F6" />
          <circle cx="120" cy="260" r="4" fill="#3B82F6" />
          <circle cx="660" cy="210" r="4" fill="#3B82F6" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};
