/* ==========================================================================
   MIREILLE DIGITAL LAB | Real-Time WebGL 3D Studio Backdrop (Three.js r186)
   Architectural luxury glass & brushed champagne 3D sculpture behind Hero.
   Zero dots, zero heavy draw calls, auto-pauses offscreen for 60fps 4G fluid.
   ========================================================================== */

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.js";

function initStudio3D() {
  const canvas = document.getElementById("studio3dCanvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return;
  }

  const isMobile = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, isMobile ? 10.5 : 8.8);

  // Studio Luxury Lighting (Violet key, Champagne rim, Soft Lavender fill)
  scene.add(new THREE.AmbientLight(0xd8b4fe, 0.42));

  const keyLight = new THREE.DirectionalLight(0xf8ecbc, 2.6);
  keyLight.position.set(6, 5, 7);
  scene.add(keyLight);

  const violetLight = new THREE.PointLight(0x9333ea, 48, 26);
  violetLight.position.set(-5.5, 2.2, 4.5);
  scene.add(violetLight);

  const lavRim = new THREE.PointLight(0xd8b4fe, 34, 24);
  lavRim.position.set(4.5, -3.5, 3.8);
  scene.add(lavRim);

  const champagneAccent = new THREE.PointLight(0xf8ecbc, 26, 20);
  champagneAccent.position.set(0, 4.2, -2.5);
  scene.add(champagneAccent);

  // Shared Luxury PBR Materials
  const obsidianGlass = new THREE.MeshPhysicalMaterial({
    color: 0x1a102b,
    metalness: 0.45,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 0.85,
    iridescenceIOR: 1.4,
    transparent: true,
    opacity: 0.88,
  });

  const champagneMetal = new THREE.MeshPhysicalMaterial({
    color: 0xf8ecbc,
    metalness: 0.92,
    roughness: 0.18,
    clearcoat: 0.8,
  });

  const lavenderRibbon = new THREE.MeshPhysicalMaterial({
    color: 0xd8b4fe,
    emissive: 0x581c87,
    emissiveIntensity: 0.55,
    metalness: 0.72,
    roughness: 0.22,
    transparent: true,
    opacity: 0.82,
  });

  const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0xd8b4fe,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
  });

  // Main Sculptural Studio Rig (Positioned gracefully to frame the Hero stage)
  const rig = new THREE.Group();
  rig.position.set(isMobile ? 0 : 1.55, isMobile ? 0.4 : -0.1, -1.6);
  scene.add(rig);

  // 1. Primary Sculpted Obsidian-Iridescent Cinema Aperture Torus
  const mainRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.09, 28, 96), obsidianGlass);
  mainRing.rotation.set(0.45, -0.35, 0.18);
  rig.add(mainRing);

  // 2. Brushed Champagne Gold Orbital Ring
  const goldRing = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.032, 20, 110), champagneMetal);
  goldRing.rotation.set(-0.62, 0.42, 0.5);
  rig.add(goldRing);

  // 3. Tilted Lavender Kinetic Halo
  const lavRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.025, 18, 96), lavenderRibbon);
  lavRing.rotation.set(1.15, 0.28, -0.4);
  rig.add(lavRing);

  // 4. Floating Sculpted Luxury Prisms (Faceted Glass & Brushed Gold)
  const prisms = [];
  const prismSpecs = [
    { geo: new THREE.OctahedronGeometry(0.62, 0), mat: obsidianGlass, pos: [-3.6, 1.85, -0.4], spd: 0.36 },
    { geo: new THREE.IcosahedronGeometry(0.46, 0), mat: champagneMetal, pos: [3.2, -1.65, 0.5], spd: -0.42 },
    { geo: new THREE.OctahedronGeometry(0.38, 0), mat: lavenderRibbon, pos: [2.75, 2.25, -1.1], spd: 0.48 },
    { geo: new THREE.IcosahedronGeometry(0.95, 1), mat: wireMaterial, pos: [0, 0, -0.2], spd: 0.14 },
  ];

  for (const spec of prismSpecs) {
    const mesh = new THREE.Mesh(spec.geo, spec.mat);
    mesh.position.set(...spec.pos);
    mesh.userData = { baseY: spec.pos[1], spd: spec.spd, phase: Math.random() * Math.PI * 2 };
    rig.add(mesh);
    prisms.push(mesh);
  }

  // Secondary subtle left-edge architectural frame (balances desktop Hero copy side)
  const leftFrame = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.018, 16, 80), champagneMetal);
  leftFrame.position.set(-6.2, -1.9, -3.4);
  leftFrame.rotation.set(0.7, 0.5, 0.2);
  scene.add(leftFrame);

  // Pointer & Scroll Parallax Targets
  const targetMouse = { x: 0, y: 0 };
  const smoothMouse = { x: 0, y: 0 };
  let scrollRatio = 0;
  let isVisible = true;

  window.addEventListener("pointermove", (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    scrollRatio = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1));
  }, { passive: true });

  const host = canvas.parentElement;
  function resize() {
    const w = host ? host.clientWidth : window.innerWidth;
    const h = host ? host.clientHeight : window.innerHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  if ("IntersectionObserver" in window && host) {
    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    io.observe(host);
  }

  const timer = new THREE.Timer();
  timer.connect(document);

  function animate() {
    timer.update();
    if (!isVisible) return;

    const dt = Math.min(timer.getDelta(), 0.05);
    const t = timer.getElapsed();

    smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.055;
    smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.055;

    // Gentle orbital motion + responsive 3D camera shift
    mainRing.rotation.z += dt * 0.14;
    mainRing.rotation.x = 0.45 + Math.sin(t * 0.35) * 0.12 + smoothMouse.y * 0.18;
    mainRing.rotation.y = -0.35 + smoothMouse.x * 0.22;

    goldRing.rotation.z -= dt * 0.1;
    goldRing.rotation.y = 0.42 + Math.cos(t * 0.28) * 0.15 - smoothMouse.x * 0.15;

    lavRing.rotation.x += dt * 0.18;
    lavRing.rotation.y -= dt * 0.11;

    leftFrame.rotation.z += dt * 0.09;
    leftFrame.rotation.x = 0.7 + smoothMouse.y * 0.15;

    for (const m of prisms) {
      m.rotation.x += dt * m.userData.spd * 0.65;
      m.rotation.y += dt * m.userData.spd;
      m.position.y = m.userData.baseY + Math.sin(t * 0.75 + m.userData.phase) * 0.22;
    }

    // Orbit lights gently for living metallic/glass sheen
    violetLight.position.x = -5.5 + Math.sin(t * 0.45) * 1.4;
    lavRim.position.y = -3.5 + Math.cos(t * 0.4) * 1.1;

    camera.position.x = smoothMouse.x * 0.65;
    camera.position.y = smoothMouse.y * 0.42 - scrollRatio * 0.85;
    camera.lookAt(rig.position.x * 0.25, -scrollRatio * 0.2, 0);

    renderer.render(scene, camera);
  }

  renderer.setAnimationLoop(animate);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStudio3D);
} else {
  initStudio3D();
}
