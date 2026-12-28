/* ==========================================================================
   MIREILLE DIGITAL LAB | Interactive 3D Studio Monolith (Three.js r186)
   100 % visible on mobile & desktop. Touch-draggable & mouse-draggable 3D
   showcase textured with real MDL productions + brushed champagne 3D frame.
   ========================================================================== */

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.js";

const FACES = [
  {
    key: "kaly",
    angle: 0,
    tag: "Publicité Produit Luxe",
    title: "Parfum KALY 15 secondes",
    desc: "Campagne multi plans générée depuis une simple photo prise au téléphone, zéro tournage.",
    img: "assets/img/poster_reel_kaly.jpg",
    type: "video",
    src: "assets/video/reel_kaly.mp4",
    wa: "Bonjour Mireille, j'ai testé ton Studio 3D (Parfum KALY) et je veux ce niveau de publicité IA.",
  },
  {
    key: "orizon",
    angle: -Math.PI / 2,
    tag: "Motion Design Tech",
    title: "ORIZON Premium EliteBook",
    desc: "Campagne Motion Design dynamique avec typographie animée et transitions rapides pour marque tech.",
    img: "assets/img/poster_reel_orizon.jpg",
    type: "video",
    src: "assets/video/reel_orizon.mp4",
    wa: "Bonjour Mireille, j'ai vu la création Motion Design ORIZON dans ton Studio 3D.",
  },
  {
    key: "mstudio",
    angle: -Math.PI,
    tag: "Cinéma IA M Studio",
    title: "Née dans l'ombre",
    desc: "Affiche officielle et méthode M Studio (+90 000 abonnés et +5 millions de vues 100 % faceless).",
    img: "assets/img/poster_nee_dans_lombre.jpg",
    type: "image",
    src: "assets/img/poster_nee_dans_lombre.jpg",
    wa: "Bonjour Mireille, je veux découvrir la méthode Films IA derrière M Studio.",
  },
  {
    key: "caudalie",
    angle: Math.PI / 2,
    tag: "Publicité Cosmétique",
    title: "Sérum Vinoperfect Luxe",
    desc: "Lumière naturelle éditoriale, textures réalistes et plans macro niveau maison de beauté.",
    img: "assets/img/poster_reel_caudalie.jpg",
    type: "video",
    src: "assets/video/reel_caudalie.mp4",
    wa: "Bonjour Mireille, j'adore la pub cosmétique Vinoperfect dans ton Studio 3D.",
  },
];

function initInteractiveMonolith3D() {
  const canvas = document.getElementById("prism3dCanvas");
  if (!canvas) return;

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

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
  camera.position.set(0, 0.2, 7.2);
  camera.lookAt(0, 0, 0);

  // Studio 3-Point Luxury Lighting (Pure white key, warm champagne rim, soft lavender fill)
  scene.add(new THREE.AmbientLight(0xffffff, 0.72));

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
  keyLight.position.set(4.5, 5.5, 6.5);
  scene.add(keyLight);

  const champagneRim = new THREE.PointLight(0xf8ecbc, 42, 20);
  champagneRim.position.set(-4.2, 2.5, 3.8);
  scene.add(champagneRim);

  const lavRim = new THREE.PointLight(0xd8b4fe, 28, 18);
  lavRim.position.set(4.2, -2.2, 3.2);
  scene.add(lavRim);

  // Main 3D Showcase Group
  const rig = new THREE.Group();
  scene.add(rig);

  // Load 4 Real Production Textures (sRGB for crisp true colors)
  const loader = new THREE.TextureLoader();
  function makeFaceMat(url) {
    const tex = loader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.24,
      metalness: 0.08,
    });
  }

  const capMat = new THREE.MeshStandardMaterial({
    color: 0x121216,
    roughness: 0.22,
    metalness: 0.88,
  });

  // BoxGeometry face order: [+x (right), -x (left), +y (top), -y (bottom), +z (front), -z (back)]
  const boxMaterials = [
    makeFaceMat(FACES[1].img), // +X right -> ORIZON
    makeFaceMat(FACES[3].img), // -X left  -> Caudalie
    capMat,                    // +Y top
    capMat,                    // -Y bottom
    makeFaceMat(FACES[0].img), // +Z front -> KALY
    makeFaceMat(FACES[2].img), // -Z back  -> M Studio Née dans l'ombre
  ];

  const cubeW = 2.05;
  const cubeH = 2.95;
  const cubeD = 2.05;
  const monolith = new THREE.Mesh(new THREE.BoxGeometry(cubeW, cubeH, cubeD), boxMaterials);
  rig.add(monolith);

  // Sculpted Brushed Champagne Gold Metallic 3D Edge Rails around Monolith
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8ecbc,
    metalness: 0.94,
    roughness: 0.18,
    clearcoat: 0.8,
  });

  const frameGroup = new THREE.Group();
  const railT = 0.036;
  const hw = cubeW / 2 + 0.012;
  const hh = cubeH / 2 + 0.012;
  const hd = cubeD / 2 + 0.012;

  // 4 Vertical Corner Columns
  const vGeo = new THREE.BoxGeometry(railT, cubeH + railT, railT);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bar = new THREE.Mesh(vGeo, goldMat);
      bar.position.set(sx * hw, 0, sz * hd);
      frameGroup.add(bar);
    }
  }
  // 4 Horizontal Top/Bottom X-Rails + 4 Z-Rails
  const hxGeo = new THREE.BoxGeometry(cubeW + railT * 1.4, railT, railT);
  const hzGeo = new THREE.BoxGeometry(railT, railT, cubeD + railT * 1.4);
  for (const sy of [-1, 1]) {
    for (const s of [-1, 1]) {
      const bx = new THREE.Mesh(hxGeo, goldMat);
      bx.position.set(0, sy * hh, s * hd);
      frameGroup.add(bx);
      const bz = new THREE.Mesh(hzGeo, goldMat);
      bz.position.set(s * hw, sy * hh, 0);
      frameGroup.add(bz);
    }
  }
  rig.add(frameGroup);

  // Sleek Floating Tilted Metallic Halo Ring Orbiting the Monolith
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.38, 0.024, 20, 100),
    new THREE.MeshPhysicalMaterial({
      color: 0xd8b4fe,
      emissive: 0x3b185f,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.18,
    })
  );
  haloRing.rotation.set(Math.PI * 0.43, 0.25, 0);
  rig.add(haloRing);

  // Subtle Floating Pedestal Ring Underneath
  const baseRing = new THREE.Mesh(
    new THREE.RingGeometry(1.55, 1.62, 72),
    new THREE.MeshBasicMaterial({
      color: 0xf8ecbc,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    })
  );
  baseRing.rotation.x = -Math.PI / 2;
  baseRing.position.y = -1.85;
  scene.add(baseRing);

  // Interaction State (Touch Drag + Mouse Drag + Smooth Snap Buttons + Auto Spin)
  let rotY = 0.28;
  let rotX = 0.08;
  let targetY = null;
  let velY = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let autoSpin = true;
  let resumeTimer = null;
  let activeIdx = 0;
  let isVisible = true;

  // UI Sync Elements
  const tagEl = document.getElementById("prism3dTag");
  const titleEl = document.getElementById("prism3dTitle");
  const descEl = document.getElementById("prism3dDesc");
  const openBtn = document.getElementById("prism3dOpenBtn");
  const faceBtns = document.querySelectorAll("[data-prism-face]");

  function updateUI(idx) {
    activeIdx = idx;
    const f = FACES[idx];
    if (tagEl) tagEl.textContent = f.tag;
    if (titleEl) titleEl.textContent = f.title;
    if (descEl) descEl.textContent = f.desc;
    faceBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
  }

  function detectFrontFace(angleY) {
    // Normalize angleY to [-PI, PI]
    const norm = Math.atan2(Math.sin(angleY), Math.cos(angleY));
    let best = 0;
    let bestDist = Infinity;
    FACES.forEach((f, i) => {
      const d = Math.abs(Math.atan2(Math.sin(norm - f.angle), Math.cos(norm - f.angle)));
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    if (best !== activeIdx) updateUI(best);
  }

  function pauseAutoBriefly() {
    autoSpin = false;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { autoSpin = true; }, 4500);
  }

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    targetY = null;
    velY = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    pauseAutoBriefly();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotY += dx * 0.011;
    velY = dx * 0.008;
    rotX = THREE.MathUtils.clamp(rotX + dy * 0.005, -0.35, 0.35);
    detectFrontFace(rotY);
  });

  const endDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  faceBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      pauseAutoBriefly();
      velY = 0;
      // Find shortest angular turn to target face
      const curMod = Math.atan2(Math.sin(rotY), Math.cos(rotY));
      const diff = Math.atan2(Math.sin(FACES[i].angle - curMod), Math.cos(FACES[i].angle - curMod));
      targetY = rotY + diff;
      updateUI(i);
    });
  });

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      const f = FACES[activeIdx];
      if (f.type === "video" && window.mdlOpenVideo) {
        window.mdlOpenVideo(f.src, f.title, f.desc, f.wa);
      } else if (f.type === "image" && window.mdlOpenImage) {
        window.mdlOpenImage(f.src, f.title, f.desc, f.wa);
      }
    });
  }

  updateUI(0);

  const host = canvas.parentElement;
  function resize() {
    const w = host ? host.clientWidth : 360;
    const h = host ? host.clientHeight : 440;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.position.z = w < 440 ? 8.7 : 7.0;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  if ("IntersectionObserver" in window && host) {
    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    io.observe(host);
  }

  const timer = new THREE.Timer();
  timer.connect(document);

  function animate() {
    timer.update();
    if (!isVisible) return;

    const dt = Math.min(timer.getDelta(), 0.05);
    const t = timer.getElapsed();

    if (!dragging) {
      if (targetY !== null) {
        const diff = targetY - rotY;
        rotY += diff * Math.min(1, dt * 7);
        if (Math.abs(diff) < 0.004) {
          rotY = targetY;
          targetY = null;
        }
      } else {
        if (Math.abs(velY) > 0.0005) {
          rotY += velY;
          velY *= 0.93;
        } else if (autoSpin) {
          rotY += dt * 0.36;
        }
        detectFrontFace(rotY);
      }
      rotX += (0.07 + Math.sin(t * 0.7) * 0.04 - rotX) * dt * 2.5;
    }

    rig.rotation.y = rotY;
    rig.rotation.x = rotX;
    rig.position.y = Math.sin(t * 1.15) * 0.1;

    haloRing.rotation.z += dt * 0.25;
    baseRing.scale.setScalar(1 + Math.sin(t * 1.15) * 0.04);

    renderer.render(scene, camera);
  }

  renderer.setAnimationLoop(animate);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initInteractiveMonolith3D);
} else {
  initInteractiveMonolith3D();
}
