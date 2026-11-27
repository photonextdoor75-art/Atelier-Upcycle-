import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    // Studio environment reflections for metallic rings & clearcoat core
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting rig: warm champagne key + cool cobalt hemisphere + rim
    const hemiLight = new THREE.HemisphereLight(0x3b82f6, 0x060913, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6e6c9, 1.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.4);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Master sculpture group ("Noyau de Gouvernance Souverain")
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [envTarget];

    // 1. Dark translucent faceted icosahedron core
    const outerIcoGeo = new THREE.IcosahedronGeometry(1.12, 0);
    const outerIcoMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1528,
      roughness: 0.22,
      metalness: 0.38,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.78,
      side: THREE.FrontSide,
    });
    const outerIcoMesh = new THREE.Mesh(outerIcoGeo, outerIcoMat);
    rootGroup.add(outerIcoMesh);
    disposables.push(outerIcoGeo, outerIcoMat);

    // 2. Luminous Cobalt edges around outer icosahedron
    const outerEdgesGeo = new THREE.EdgesGeometry(outerIcoGeo);
    const outerEdgesMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.85,
    });
    const outerEdges = new THREE.LineSegments(outerEdgesGeo, outerEdgesMat);
    outerEdges.scale.setScalar(1.003);
    rootGroup.add(outerEdges);
    disposables.push(outerEdgesGeo, outerEdgesMat);

    // 3. Inner Champagne Gold octahedron wireframe + central sovereign prism
    const innerGroup = new THREE.Group();
    const innerOctaGeo = new THREE.OctahedronGeometry(0.66, 0);
    const innerEdgesGeo = new THREE.EdgesGeometry(innerOctaGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0xc8a86b,
      transparent: true,
      opacity: 0.82,
    });
    const innerEdges = new THREE.LineSegments(innerEdgesGeo, innerEdgesMat);
    innerGroup.add(innerEdges);

    const prismGeo = new THREE.IcosahedronGeometry(0.24, 0);
    const prismMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.8,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    innerGroup.add(prismMesh);
    rootGroup.add(innerGroup);
    disposables.push(innerOctaGeo, innerEdgesGeo, innerEdgesMat, prismGeo, prismMat);

    // 4. Two counter-rotating tilted orbital rings (Cobalt + Champagne Gold)
    const ring1Pivot = new THREE.Group();
    ring1Pivot.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0);
    const ring1Geo = new THREE.TorusGeometry(1.74, 0.014, 12, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1e40af,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.18,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Pivot.add(ring1Mesh);

    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const cobaltNodeMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.9,
      metalness: 0.6,
      roughness: 0.2,
    });
    const node1 = new THREE.Mesh(nodeGeo, cobaltNodeMat);
    node1.position.set(1.74, 0, 0);
    ring1Pivot.add(node1);
    rootGroup.add(ring1Pivot);
    disposables.push(ring1Geo, ring1Mat, nodeGeo, cobaltNodeMat);

    const ring2Pivot = new THREE.Group();
    ring2Pivot.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, Math.PI * 0.08);
    const ring2Geo = new THREE.TorusGeometry(2.08, 0.011, 12, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xc8a86b,
      emissive: 0x7c5e2a,
      emissiveIntensity: 0.3,
      metalness: 0.92,
      roughness: 0.16,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Pivot.add(ring2Mesh);

    const goldNodeMat = new THREE.MeshStandardMaterial({
      color: 0xe6cfa1,
      emissive: 0xc8a86b,
      emissiveIntensity: 0.85,
      metalness: 0.7,
      roughness: 0.18,
    });
    const node2 = new THREE.Mesh(nodeGeo, goldNodeMat);
    node2.position.set(-2.08, 0, 0);
    ring2Pivot.add(node2);
    rootGroup.add(ring2Pivot);
    disposables.push(ring2Geo, ring2Mat, goldNodeMat);

    // 5. ~150 discrete micro-particles
    const particleCount = 150;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const cobaltColor = new THREE.Color(0x3b82f6);
    const champagneColor = new THREE.Color(0xc8a86b);
    const slateColor = new THREE.Color(0x94a3b8);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.9 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      const pick = i % 5 === 0 ? champagneColor : i % 2 === 0 ? cobaltColor : slateColor;
      particleColors[i * 3] = pick.r;
      particleColors[i * 3 + 1] = pick.g;
      particleColors[i * 3 + 2] = pick.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.032,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);
    disposables.push(particlesGeo, particlesMat);

    // Smooth pointer & scroll inertia state (no GC inside loop)
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let scrollFactor = 0;
    let contextLost = false;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetTiltY = THREE.MathUtils.clamp(nx * 0.35, -0.35, 0.35);
      targetTiltX = THREE.MathUtils.clamp(ny * 0.25, -0.25, 0.25);
    };

    const handleScroll = () => {
      scrollFactor = THREE.MathUtils.clamp(window.scrollY / 900, 0, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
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

      // Smooth exponential damping for pointer/scroll tilt
      currentTiltX = THREE.MathUtils.damp(currentTiltX, targetTiltX + scrollFactor * 0.22, 4.2, delta);
      currentTiltY = THREE.MathUtils.damp(currentTiltY, targetTiltY, 4.2, delta);

      // Core rotation + subtle float
      outerIcoMesh.rotation.y = elapsed * 0.16;
      outerIcoMesh.rotation.x = Math.sin(elapsed * 0.25) * 0.12;
      outerEdges.rotation.copy(outerIcoMesh.rotation);

      // Counter-rotating inner octahedron
      innerGroup.rotation.y = -elapsed * 0.28;
      innerGroup.rotation.z = elapsed * 0.18;

      // Counter-rotating orbital rings
      ring1Pivot.rotation.z += delta * 0.24;
      ring2Pivot.rotation.z -= delta * 0.19;

      // Gentle global tilt + particle drift
      rootGroup.rotation.x = currentTiltX;
      rootGroup.rotation.y = currentTiltY;
      rootGroup.position.y = Math.sin(elapsed * 0.7) * 0.06;

      particlesMesh.rotation.y = elapsed * 0.04 + currentTiltY * 0.25;
      particlesMesh.rotation.x = currentTiltX * 0.2;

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
      <div className="w-full h-full flex items-center justify-center pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 320 320" className="w-64 h-64 sm:w-80 sm:h-80 opacity-85" fill="none">
          <circle cx="160" cy="160" r="126" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="160" cy="160" r="96" stroke="#C8A86B" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="160,64 243,112 243,208 160,256 77,208 77,112" stroke="#3B82F6" strokeWidth="1.5" fill="#0B1528" fillOpacity="0.6" />
          <polygon points="160,104 208,160 160,216 112,160" stroke="#C8A86B" strokeWidth="1.25" />
          <circle cx="160" cy="160" r="6" fill="#3B82F6" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};
