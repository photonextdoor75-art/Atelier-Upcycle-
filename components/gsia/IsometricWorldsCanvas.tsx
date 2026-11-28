import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type IsometricWorldId = 0 | 1 | 2 | 3;

interface IsometricWorldsCanvasProps {
  activeWorld: IsometricWorldId;
  className?: string;
}

const WORLD_TOP_COLORS = [0x2c4a3e, 0x263547, 0x253248, 0x1f2d3d];

function disposeObjectTree(obj: THREE.Object3D) {
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material.dispose();
      }
    }
  });
}

function createLowPolyTree(x: number, z: number, scale = 1): THREE.Group {
  const tree = new THREE.Group();
  const trunkGeo = new THREE.CylinderGeometry(0.06 * scale, 0.08 * scale, 0.32 * scale, 6);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x7c5238,
    roughness: 0.9,
    flatShading: true,
  });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 0.16 * scale;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  const crownMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    roughness: 0.8,
    flatShading: true,
  });
  const crown1 = new THREE.Mesh(new THREE.ConeGeometry(0.26 * scale, 0.48 * scale, 6), crownMat);
  crown1.position.y = 0.48 * scale;
  crown1.castShadow = true;
  tree.add(crown1);

  const crown2 = new THREE.Mesh(new THREE.ConeGeometry(0.19 * scale, 0.38 * scale, 6), crownMat);
  crown2.position.y = 0.72 * scale;
  crown2.castShadow = true;
  tree.add(crown2);

  tree.position.set(x, 0.14, z);
  return tree;
}

function createIslandBase(topColorHex: number): THREE.Group {
  const island = new THREE.Group();

  // Stratum 1: Top surface
  const topGeo = new THREE.BoxGeometry(7.2, 0.28, 7.2);
  const topMat = new THREE.MeshStandardMaterial({
    color: topColorHex,
    roughness: 0.85,
    metalness: 0.05,
    flatShading: true,
  });
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.y = 0;
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  island.add(topMesh);

  // Subtle architectural perimeter rim
  const rimGeo = new THREE.BoxGeometry(7.32, 0.06, 7.32);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.7,
    metalness: 0.2,
    flatShading: true,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.position.y = -0.13;
  island.add(rim);

  // Stratum 2: Terracotta / Copper mid-layer
  const midGeo = new THREE.BoxGeometry(6.95, 0.34, 6.95);
  const midMat = new THREE.MeshStandardMaterial({
    color: 0x8a5438,
    roughness: 0.9,
    flatShading: true,
  });
  const midMesh = new THREE.Mesh(midGeo, midMat);
  midMesh.position.y = -0.32;
  midMesh.receiveShadow = true;
  island.add(midMesh);

  // Stratum 3: Deep slate bedrock
  const baseGeo = new THREE.BoxGeometry(6.55, 0.62, 6.55);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x161f30,
    roughness: 0.92,
    flatShading: true,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.y = -0.8;
  island.add(baseMesh);

  // Underside geometric rock spikes
  const spikeMat = new THREE.MeshStandardMaterial({
    color: 0x0f1624,
    roughness: 0.95,
    flatShading: true,
  });
  const spikes: Array<[number, number, number, number]> = [
    [0, 0, 1.4, 1.4],
    [-1.8, -1.6, 0.9, 1.0],
    [1.9, 1.5, 0.85, 0.95],
    [-1.6, 1.8, 0.75, 0.8],
    [1.7, -1.7, 0.8, 0.9],
  ];
  spikes.forEach(([sx, sz, r, h]) => {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), spikeMat);
    spike.rotation.x = Math.PI;
    spike.position.set(sx, -1.1 - h * 0.45, sz);
    island.add(spike);
  });

  // Corner trees
  island.add(createLowPolyTree(-3.0, -3.0, 0.95));
  island.add(createLowPolyTree(-2.55, -3.1, 0.72));
  island.add(createLowPolyTree(3.05, -2.95, 0.88));
  island.add(createLowPolyTree(-3.05, 2.95, 0.82));

  return island;
}

interface WorldAnimator {
  group: THREE.Group;
  update: (elapsed: number, delta: number) => void;
}

// MONDE 1: Mairie, Entité Publique & IA Souveraine
function buildWorld1(): WorldAnimator {
  const group = new THREE.Group();

  // Mairie / Public building (back-left)
  const mairie = new THREE.Group();
  mairie.position.set(-1.65, 0.14, -1.4);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75, flatShading: true });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xc8a86b, roughness: 0.35, metalness: 0.7, flatShading: true });

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.16, 1.5), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8, flatShading: true }));
  plinth.position.y = 0.08;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  mairie.add(plinth);

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.95, 1.2), stoneMat);
  body.position.y = 0.63;
  body.castShadow = true;
  body.receiveShadow = true;
  mairie.add(body);

  // 4 White Columns
  const colGeo = new THREE.CylinderGeometry(0.065, 0.075, 0.88, 8);
  [-0.65, -0.22, 0.22, 0.65].forEach((cx) => {
    const col = new THREE.Mesh(colGeo, stoneMat);
    col.position.set(cx, 0.6, 0.66);
    col.castShadow = true;
    mairie.add(col);
  });

  // Pediment & Roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.42, 0.55, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.05, 1, 0.78);
  roof.position.y = 1.38;
  roof.castShadow = true;
  mairie.add(roof);

  // Tricolor flag on slender pole
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.75, 6), goldMat);
  pole.position.set(0, 1.85, 0);
  mairie.add(pole);

  const flagGroup = new THREE.Group();
  flagGroup.position.set(0.02, 2.1, 0);
  const fBlue = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.02), new THREE.MeshBasicMaterial({ color: 0x000091 }));
  fBlue.position.x = 0.06;
  const fWhite = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.02), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  fWhite.position.x = 0.17;
  const fRed = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.02), new THREE.MeshBasicMaterial({ color: 0xe1000f }));
  fRed.position.x = 0.28;
  flagGroup.add(fBlue, fWhite, fRed);
  mairie.add(flagGroup);

  group.add(mairie);

  // Sovereign AI Core Dome (front-right)
  const coreBase = new THREE.Group();
  coreBase.position.set(1.55, 0.14, 1.35);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.24, 8), roofMat);
  pedestal.position.y = 0.12;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  coreBase.add(pedestal);

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.85,
    roughness: 0.2,
    metalness: 0.6,
    flatShading: true,
  });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), crystalMat);
  crystal.position.y = 0.72;
  crystal.castShadow = true;
  coreBase.add(crystal);

  const domeMat = new THREE.MeshStandardMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0.26,
    roughness: 0.15,
    metalness: 0.2,
    flatShading: true,
  });
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.92, 0.85, 8), domeMat);
  dome.position.y = 0.66;
  coreBase.add(dome);

  const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.035, 8, 32), goldMat);
  coreRing.rotation.x = Math.PI / 2;
  coreRing.position.y = 0.66;
  coreBase.add(coreRing);

  group.add(coreBase);

  // Luminous closed-loop bridge/rail between Mairie & Sovereign Core
  const circuitCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-1.3, 0.28, -0.4),
      new THREE.Vector3(-0.2, 0.34, 0.9),
      new THREE.Vector3(1.1, 0.34, 1.35),
      new THREE.Vector3(1.55, 0.34, 0.2),
      new THREE.Vector3(0.4, 0.34, -0.9),
      new THREE.Vector3(-0.9, 0.28, -1.2),
    ],
    true
  );

  const bridgeGeo = new THREE.TubeGeometry(circuitCurve, 64, 0.08, 6, true);
  const bridgeMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    flatShading: true,
  });
  const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
  bridge.receiveShadow = true;
  group.add(bridge);

  // Animated data packets transforming from Blue -> Gold after passing the AI Core
  const packetGeo = new THREE.BoxGeometry(0.2, 0.14, 0.26);
  const packets: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; offset: number }> = [];
  for (let i = 0; i < 4; i++) {
    const pMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 0.6,
      flatShading: true,
    });
    const pMesh = new THREE.Mesh(packetGeo, pMat);
    pMesh.castShadow = true;
    group.add(pMesh);
    packets.push({ mesh: pMesh, mat: pMat, offset: i * 0.25 });
  }

  const _pos = new THREE.Vector3();
  const _look = new THREE.Vector3();

  return {
    group,
    update: (elapsed) => {
      flagGroup.rotation.y = Math.sin(elapsed * 3.2) * 0.14;
      crystal.rotation.y = elapsed * 0.9;
      crystal.position.y = 0.72 + Math.sin(elapsed * 2.1) * 0.06;
      coreRing.rotation.z = elapsed * 0.6;
      coreRing.rotation.y = Math.sin(elapsed * 0.7) * 0.2;

      packets.forEach((p) => {
        const t = (elapsed * 0.16 + p.offset) % 1;
        circuitCurve.getPointAt(t, _pos);
        circuitCurve.getPointAt((t + 0.02) % 1, _look);
        p.mesh.position.set(_pos.x, _pos.y + 0.14, _pos.z);
        p.mesh.lookAt(_look.x, _look.y + 0.14, _look.z);

        // Packets turn Champagne Gold after passing the AI Core (t between 0.35 and 0.95)
        const isProcessed = t > 0.35 && t < 0.95;
        p.mat.color.setHex(isProcessed ? 0xc8a86b : 0x3b82f6);
        p.mat.emissive.setHex(isProcessed ? 0x9a7b3e : 0x2563eb);
      });
    },
  };
}

// MONDE 2: Workflows Métiers Simplifiés
function buildWorld2(): WorldAnimator {
  const group = new THREE.Group();

  const slateMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xc8a86b, roughness: 0.35, metalness: 0.7, flatShading: true });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.5, flatShading: true });

  // Central Golden Sorting Gantry
  const gantry = new THREE.Group();
  gantry.position.set(0, 0.14, 0);
  const pillarGeo = new THREE.BoxGeometry(0.22, 1.35, 0.22);
  const pLeft = new THREE.Mesh(pillarGeo, goldMat);
  pLeft.position.set(-0.7, 0.675, 0);
  pLeft.castShadow = true;
  const pRight = new THREE.Mesh(pillarGeo, goldMat);
  pRight.position.set(0.7, 0.675, 0);
  pRight.castShadow = true;
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 0.38), slateMat);
  topBeam.position.set(0, 1.38, 0);
  topBeam.castShadow = true;
  const scanBar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.05), blueMat);
  scanBar.position.set(0, 0.9, 0);
  gantry.add(pLeft, pRight, topBeam, scanBar);
  group.add(gantry);

  // Intake cluttered stack (back-left)
  const intakePad = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 1.3), slateMat);
  intakePad.position.set(-2.0, 0.21, -0.9);
  intakePad.receiveShadow = true;
  group.add(intakePad);

  // 3 aligned output terminals (front-right: Courriers, Synthèses, Pièces)
  const terminalColors = [0x3b82f6, 0x10b981, 0xc8a86b];
  [-1.1, 0, 1.1].forEach((tz, idx) => {
    const desk = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.36, 0.72), slateMat);
    desk.position.set(2.05, 0.32, tz);
    desk.castShadow = true;
    desk.receiveShadow = true;
    group.add(desk);

    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.36, 0.52),
      new THREE.MeshStandardMaterial({
        color: terminalColors[idx],
        emissive: terminalColors[idx],
        emissiveIntensity: 0.45,
        flatShading: true,
      })
    );
    screen.position.set(2.22, 0.68, tz);
    screen.castShadow = true;
    group.add(screen);
  });

  // Closed conveyor rail passing under gantry
  const railCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-2.1, 0.26, -0.9),
      new THREE.Vector3(-1.0, 0.26, -0.4),
      new THREE.Vector3(0, 0.26, 0),
      new THREE.Vector3(1.25, 0.26, 0),
      new THREE.Vector3(1.3, 0.26, 1.45),
      new THREE.Vector3(-1.5, 0.26, 1.35),
    ],
    true
  );

  const rail = new THREE.Mesh(
    new THREE.TubeGeometry(railCurve, 64, 0.075, 6, true),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, flatShading: true })
  );
  rail.receiveShadow = true;
  group.add(rail);

  const blockGeo = new THREE.BoxGeometry(0.22, 0.16, 0.22);
  const blocks: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; offset: number }> = [];
  const rawColors = [0xf59e0b, 0xef4444, 0x3b82f6, 0x10b981, 0xc8a86b];

  for (let i = 0; i < 5; i++) {
    const bMat = new THREE.MeshStandardMaterial({
      color: rawColors[i],
      roughness: 0.4,
      flatShading: true,
    });
    const bMesh = new THREE.Mesh(blockGeo, bMat);
    bMesh.castShadow = true;
    group.add(bMesh);
    blocks.push({ mesh: bMesh, mat: bMat, offset: i * 0.2 });
  }

  const _pos = new THREE.Vector3();

  return {
    group,
    update: (elapsed) => {
      scanBar.position.y = 0.72 + Math.sin(elapsed * 3.4) * 0.28;

      blocks.forEach((b, idx) => {
        const t = (elapsed * 0.18 + b.offset) % 1;
        railCurve.getPointAt(t, _pos);
        b.mesh.position.set(_pos.x, _pos.y + 0.14, _pos.z);

        // Before gantry: tumbled / chaotic rotation; after gantry: aligned upright
        if (t < 0.35 || t > 0.85) {
          b.mesh.rotation.set(elapsed * 1.6 + idx, elapsed * 1.2, 0.4);
          b.mat.color.setHex(rawColors[idx]);
        } else {
          b.mesh.rotation.set(0, 0, 0);
          b.mat.color.setHex(0x10b981);
        }
      });
    },
  };
}

// MONDE 3: Migration Messagerie & Cloud Microsoft 365
function buildWorld3(): WorldAnimator {
  const group = new THREE.Group();

  const greyMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.7, flatShading: true });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, flatShading: true });
  const cloudBlueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.35, metalness: 0.25, flatShading: true });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xc8a86b, roughness: 0.3, metalness: 0.75, flatShading: true });

  // Left: Legacy On-Prem Server with blinking orange LED
  const legacy = new THREE.Group();
  legacy.position.set(-2.0, 0.14, 0.4);
  const rack = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.25, 0.85), greyMat);
  rack.position.y = 0.625;
  rack.castShadow = true;
  rack.receiveShadow = true;
  legacy.add(rack);

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.55, 6), darkMat);
  antenna.position.set(0.25, 1.5, -0.2);
  legacy.add(antenna);

  const warnLedMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const warnLed = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.04), warnLedMat);
  warnLed.position.set(-0.22, 0.95, 0.44);
  legacy.add(warnLed);
  group.add(legacy);

  // Right: Modern Cloud Campus (Blue & White towers + floating Golden Entra ID shield)
  const campus = new THREE.Group();
  campus.position.set(1.9, 0.14, -0.4);

  const tower1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.65, 0.85), cloudBlueMat);
  tower1.position.set(0, 0.825, 0);
  tower1.castShadow = true;
  campus.add(tower1);

  const tower2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.15, 0.7), whiteMat);
  tower2.position.set(-0.62, 0.575, 0.45);
  tower2.castShadow = true;
  campus.add(tower2);

  const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
  shield.position.set(0, 2.05, 0);
  shield.castShadow = true;
  campus.add(shield);
  group.add(campus);

  // Central Bridge + Golden Security Tunnel Portal
  const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.7), darkMat);
  bridgeDeck.position.set(0, 0.25, 0);
  bridgeDeck.receiveShadow = true;
  bridgeDeck.castShadow = true;
  group.add(bridgeDeck);

  const portal = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.065, 8, 24, Math.PI), goldMat);
  portal.position.set(0, 0.32, 0);
  portal.rotation.y = Math.PI / 2;
  portal.castShadow = true;
  group.add(portal);

  // Migrating mail capsules along bridge loop
  const trackCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-1.8, 0.38, 0.25),
      new THREE.Vector3(0, 0.38, 0),
      new THREE.Vector3(1.7, 0.38, -0.25),
      new THREE.Vector3(0.4, 0.22, -1.5),
      new THREE.Vector3(-1.2, 0.22, -1.1),
    ],
    true
  );

  const capsuleGeo = new THREE.BoxGeometry(0.28, 0.16, 0.2);
  const capsules: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; offset: number }> = [];
  for (let i = 0; i < 4; i++) {
    const cMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.4,
      flatShading: true,
    });
    const cMesh = new THREE.Mesh(capsuleGeo, cMat);
    cMesh.castShadow = true;
    group.add(cMesh);
    capsules.push({ mesh: cMesh, mat: cMat, offset: i * 0.25 });
  }

  const _pos = new THREE.Vector3();
  const _look = new THREE.Vector3();

  return {
    group,
    update: (elapsed) => {
      warnLedMat.color.setHex(Math.sin(elapsed * 6) > 0 ? 0xf59e0b : 0x78350f);
      shield.rotation.y = elapsed * 0.9;
      shield.position.y = 2.05 + Math.sin(elapsed * 2) * 0.06;

      capsules.forEach((c) => {
        const t = (elapsed * 0.17 + c.offset) % 1;
        trackCurve.getPointAt(t, _pos);
        trackCurve.getPointAt((t + 0.02) % 1, _look);
        c.mesh.position.set(_pos.x, _pos.y + 0.1, _pos.z);
        c.mesh.lookAt(_look.x, _look.y + 0.1, _look.z);

        const secured = t > 0.22 && t < 0.72;
        c.mat.color.setHex(secured ? 0x3b82f6 : 0xf59e0b);
        c.mat.emissive.setHex(secured ? 0x1d4ed8 : 0xb45309);
      });
    },
  };
}

// MONDE 4: Data Center Souverain, Backups 3-2-1 & Support IDF
function buildWorld4(): WorldAnimator {
  const group = new THREE.Group();

  const rackMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.35, flatShading: true });
  const vaultMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.65, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xc8a86b, roughness: 0.3, metalness: 0.75, flatShading: true });
  const officeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75, flatShading: true });

  // Modular Sovereign Data Center (back-left)
  const dc = new THREE.Group();
  dc.position.set(-1.65, 0.14, -1.45);
  const dcLeds: THREE.MeshBasicMaterial[] = [];

  [-0.65, 0, 0.65].forEach((rx, idx) => {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 0.8), rackMat);
    rack.position.set(rx, 0.575, 0);
    rack.castShadow = true;
    rack.receiveShadow = true;
    dc.add(rack);

    const ledMat = new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0x10b981 : 0x3b82f6 });
    dcLeds.push(ledMat);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.04), ledMat);
    led.position.set(rx, 0.9, 0.41);
    dc.add(led);
  });

  // Cooling unit fan
  const fanGroup = new THREE.Group();
  fanGroup.position.set(0, 1.22, 0);
  const fanBlade = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.12), goldMat);
  fanGroup.add(fanBlade);
  dc.add(fanGroup);
  group.add(dc);

  // Immutable Backup Vault (back-right)
  const vault = new THREE.Group();
  vault.position.set(1.75, 0.14, -1.35);
  const vaultPad = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.5), rackMat);
  vaultPad.position.y = 0.06;
  vaultPad.receiveShadow = true;
  vault.add(vaultPad);

  const vaultBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 1.15), vaultMat);
  vaultBody.position.y = 0.64;
  vaultBody.castShadow = true;
  vault.add(vaultBody);

  // Golden padlock on front
  const lockBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.12), goldMat);
  lockBody.position.set(0, 0.62, 0.62);
  const lockShackle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 6, 16, Math.PI), goldMat);
  lockShackle.position.set(0, 0.78, 0.62);
  vault.add(lockBody, lockShackle);
  group.add(vault);

  // Conduit tube from Data Center to Backup Vault + emerald backup pulses
  const conduitCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.7, 0.45, -1.4),
    new THREE.Vector3(0.15, 0.55, -1.55),
    new THREE.Vector3(1.1, 0.45, -1.35),
  ]);
  const conduit = new THREE.Mesh(
    new THREE.TubeGeometry(conduitCurve, 24, 0.07, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.35, flatShading: true })
  );
  group.add(conduit);

  const pulseGeo = new THREE.SphereGeometry(0.085, 10, 10);
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
  const pulses: Array<{ mesh: THREE.Mesh; offset: number }> = [];
  for (let i = 0; i < 3; i++) {
    const pm = new THREE.Mesh(pulseGeo, pulseMat);
    group.add(pm);
    pulses.push({ mesh: pm, offset: i * 0.33 });
  }

  // Client office building (front-left) + IDF Support Shuttle loop
  const office = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 0.95), officeMat);
  office.position.set(-1.75, 0.56, 1.55);
  office.castShadow = true;
  office.receiveShadow = true;
  group.add(office);

  const roadCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-1.6, 0.16, 0.25),
      new THREE.Vector3(0.4, 0.16, 0.35),
      new THREE.Vector3(1.8, 0.16, 1.1),
      new THREE.Vector3(1.3, 0.16, 2.25),
      new THREE.Vector3(-0.4, 0.16, 2.2),
      new THREE.Vector3(-0.85, 0.16, 1.15),
    ],
    true
  );
  const road = new THREE.Mesh(
    new THREE.TubeGeometry(roadCurve, 64, 0.18, 6, true),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9, flatShading: true })
  );
  road.scale.y = 0.25;
  road.position.y = 0.12;
  road.receiveShadow = true;
  group.add(road);

  // Stylized IDF Support Van
  const van = new THREE.Group();
  const vanBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.48), new THREE.MeshStandardMaterial({ color: 0x3b82f6, flatShading: true }));
  vanBody.position.y = 0.15;
  vanBody.castShadow = true;
  const vanRoof = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.36), goldMat);
  vanRoof.position.y = 0.28;
  van.add(vanBody, vanRoof);
  group.add(van);

  const _pos = new THREE.Vector3();
  const _look = new THREE.Vector3();

  return {
    group,
    update: (elapsed) => {
      fanGroup.rotation.y = elapsed * 4.5;
      dcLeds.forEach((mat, i) => {
        const blink = Math.sin(elapsed * 5 + i * 2) > 0;
        mat.color.setHex(i % 2 === 0 ? (blink ? 0x10b981 : 0x065f46) : blink ? 0x3b82f6 : 0x1e3a8a);
      });

      pulses.forEach((p) => {
        const t = (elapsed * 0.45 + p.offset) % 1;
        conduitCurve.getPointAt(t, _pos);
        p.mesh.position.copy(_pos);
      });

      const vt = (elapsed * 0.15) % 1;
      roadCurve.getPointAt(vt, _pos);
      roadCurve.getPointAt((vt + 0.02) % 1, _look);
      van.position.set(_pos.x, 0.15, _pos.z);
      van.lookAt(_look.x, 0.15, _look.z);
    },
  };
}

export const IsometricWorldsCanvas: React.FC<IsometricWorldsCanvasProps> = ({
  activeWorld,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeWorldRef = useRef<IsometricWorldId>(activeWorld);
  const isVisibleRef = useRef<boolean>(true);
  const switchWorldCallbackRef = useRef<((id: IsometricWorldId) => void) | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    activeWorldRef.current = activeWorld;
    if (switchWorldCallbackRef.current) {
      switchWorldCallbackRef.current(activeWorld);
    }
  }, [activeWorld]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // True Isometric OrthographicCamera at 45°
    const frustumSize = 9.4;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      100
    );
    camera.position.set(14, 14, 14);
    camera.lookAt(0, 0, 0);

    // Warm Hemisphere + Soft Shadow Directional Key + Cool Rim
    const hemiLight = new THREE.HemisphereLight(0xfff1dc, 0x0f172a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.85);
    keyLight.position.set(10, 18, 8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 40;
    const d = 8.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 0.72);
    rimLight.position.set(-10, 6, -10);
    scene.add(rimLight);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    let islandBase: THREE.Group | null = null;
    let currentWorld: WorldAnimator | null = null;
    let popScale = 1;
    let popVelocity = 0;
    let spinImpulse = 0;

    const mountWorld = (id: IsometricWorldId) => {
      if (islandBase) {
        masterGroup.remove(islandBase);
        disposeObjectTree(islandBase);
      }
      if (currentWorld) {
        masterGroup.remove(currentWorld.group);
        disposeObjectTree(currentWorld.group);
      }

      islandBase = createIslandBase(WORLD_TOP_COLORS[id]);
      masterGroup.add(islandBase);

      switch (id) {
        case 0:
          currentWorld = buildWorld1();
          break;
        case 1:
          currentWorld = buildWorld2();
          break;
        case 2:
          currentWorld = buildWorld3();
          break;
        case 3:
          currentWorld = buildWorld4();
          break;
      }
      masterGroup.add(currentWorld.group);
      popScale = 0.78;
      popVelocity = 3.2;
      spinImpulse = 0.35;
    };

    switchWorldCallbackRef.current = mountWorld;
    mountWorld(activeWorldRef.current);

    // Interactive gentle touch/mouse drag with elastic return
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
    let currentRotY = 0;
    let currentRotX = 0;
    let contextLost = false;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      dragRotY = THREE.MathUtils.clamp(dragRotY + dx * 0.008, -0.85, 0.85);
      dragRotX = THREE.MathUtils.clamp(dragRotX + dy * 0.004, -0.25, 0.25);
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      const a = w / h;
      camera.left = (-frustumSize * a) / 2;
      camera.right = (frustumSize * a) / 2;
      camera.top = frustumSize / 2;
      camera.bottom = -frustumSize / 2;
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

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('resize', handleResize);
    domEl.addEventListener('webglcontextlost', handleContextLost);
    domEl.addEventListener('webglcontextrestored', handleContextRestored);

    // Pause animation loop when offscreen so only visible canvas uses GPU
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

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
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (isVisibleRef.current) {
        if (!isDragging) {
          dragRotY = THREE.MathUtils.damp(dragRotY, 0, 2.4, delta);
          dragRotX = THREE.MathUtils.damp(dragRotX, 0, 2.4, delta);
        }
        spinImpulse = THREE.MathUtils.damp(spinImpulse, 0, 5.5, delta);

        // Elastic pop-up spring on world switch
        const springForce = (1 - popScale) * 42;
        popVelocity = (popVelocity + springForce * delta) * Math.exp(-8.5 * delta);
        popScale = THREE.MathUtils.clamp(popScale + popVelocity * delta, 0.7, 1.12);

        currentRotY = THREE.MathUtils.damp(currentRotY, dragRotY + spinImpulse, 7, delta);
        currentRotX = THREE.MathUtils.damp(currentRotX, dragRotX, 7, delta);

        masterGroup.rotation.y = currentRotY;
        masterGroup.rotation.x = currentRotX;
        masterGroup.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.09;

        if (currentWorld) {
          currentWorld.group.scale.setScalar(popScale);
          if (!prefersReducedMotion) {
            currentWorld.update(elapsed, delta);
          }
        }

        renderer.render(scene, camera);
      }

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
      observer.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('webglcontextrestored', handleContextRestored);

      if (islandBase) disposeObjectTree(islandBase);
      if (currentWorld) disposeObjectTree(currentWorld.group);
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div className={`flex items-center justify-center bg-[#0F1524] border border-white/[0.08] rounded-xl p-8 ${className}`}>
        <div className="text-center">
          <p className="font-mono text-xs text-[#C8A86B]">APERÇU ISOMÉTRIQUE</p>
          <p className="mt-2 font-display text-lg text-[#F8FAFC]">
            Infrastructure Souveraine GSIA Public
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`w-full h-full cursor-grab active:cursor-grabbing select-none touch-pan-y ${className}`}
      aria-label="Démonstrateur 3D isométrique interactif — faites glisser pour orienter l'îlot"
    />
  );
};
