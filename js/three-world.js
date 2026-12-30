/* ==========================================================================
   Live Three.js 3D Atmospheric World (Kage-inspired x Offshore Oil & Gas)
   - Full-viewport fixed WebGL 3D scene behind scroll sections
   - Procedural 3D Offshore Rig & Derrick with warm deck lights + beacon
   - Animated 3D Reservoir/Ocean Wave Mesh + Vermilion Moon Halo
   - 3D Floating Wireframe Nodes & Rising Vermilion Embers
   - Scroll-driven 3D camera flight + smooth pointer parallax
   ========================================================================== */

(function initThreeWorld() {
  const canvas = document.getElementById("three-world");
  if (!canvas || typeof window.THREE === "undefined") return;

  const THREE = window.THREE;
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const toggleBtn = document.getElementById("motion-toggle");

  let isPaused = motionQuery.matches;
  let rafId = null;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  // Scene & Fog (Kage deep obsidian atmosphere)
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x06070a);
  scene.fog = new THREE.FogExp2(0x06070a, 0.022);

  // Camera
  const camera = new THREE.PerspectiveCamera(
    46,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    180
  );
  camera.position.set(0, 4.2, 22);

  // Lighting
  const ambient = new THREE.AmbientLight(0x262c3a, 1.4);
  scene.add(ambient);

  const moonLight = new THREE.DirectionalLight(0xff4c3b, 2.2);
  moonLight.position.set(16, 18, -28);
  scene.add(moonLight);

  const rimLight = new THREE.DirectionalLight(0x4b74ff, 0.75);
  rimLight.position.set(-18, 10, 14);
  scene.add(rimLight);

  const rigGlowLight = new THREE.PointLight(0xff6b3d, 3.2, 28);
  rigGlowLight.position.set(7.5, 5.2, -4.5);
  scene.add(rigGlowLight);

  // ------------------------------------------------------------------
  // 1. Kage Vermilion Moon / Horizon Orb + Atmospheric Halo
  // ------------------------------------------------------------------
  const moonGroup = new THREE.Group();
  moonGroup.position.set(11, 10.5, -36);

  const moonGeo = new THREE.SphereGeometry(5.4, 48, 48);
  const moonMat = new THREE.MeshBasicMaterial({ color: 0xe0231c });
  const moonMesh = new THREE.Mesh(moonGeo, moonMat);
  moonGroup.add(moonMesh);

  // Soft radial glow sprite behind moon
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  const gctx = glowCanvas.getContext("2d");
  const grad = gctx.createRadialGradient(128, 128, 18, 128, 128, 128);
  grad.addColorStop(0, "rgba(224, 35, 28, 0.78)");
  grad.addColorStop(0.35, "rgba(224, 35, 28, 0.25)");
  grad.addColorStop(1, "rgba(6, 7, 10, 0)");
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, 256, 256);

  const glowTex = new THREE.CanvasTexture(glowCanvas);
  const haloMat = new THREE.SpriteMaterial({
    map: glowTex,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloSprite = new THREE.Sprite(haloMat);
  haloSprite.scale.set(34, 34, 1);
  moonGroup.add(haloSprite);
  scene.add(moonGroup);

  // ------------------------------------------------------------------
  // 2. Animated 3D Reservoir / Ocean Terrain Grid
  // ------------------------------------------------------------------
  const oceanGeo = new THREE.PlaneGeometry(140, 120, 72, 60);
  oceanGeo.rotateX(-Math.PI / 2);

  const oceanBaseY = new Float32Array(oceanGeo.attributes.position.count);
  for (let i = 0; i < oceanBaseY.length; i++) {
    oceanBaseY[i] = oceanGeo.attributes.position.getY(i);
  }

  const oceanSolidMat = new THREE.MeshStandardMaterial({
    color: 0x090c12,
    metalness: 0.75,
    roughness: 0.32,
    flatShading: true,
  });
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanSolidMat);
  oceanMesh.position.set(0, -2.6, -16);
  scene.add(oceanMesh);

  const oceanWireMat = new THREE.MeshBasicMaterial({
    color: 0xe0231c,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
  });
  const oceanWire = new THREE.Mesh(oceanGeo, oceanWireMat);
  oceanWire.position.set(0, -2.56, -16);
  scene.add(oceanWire);

  // ------------------------------------------------------------------
  // 3. Procedural 3D Offshore Drilling Rig Silhouette
  // ------------------------------------------------------------------
  const rigGroup = new THREE.Group();
  rigGroup.position.set(7.5, -2.6, -5.5);
  rigGroup.rotation.y = -0.35;

  const steelDark = new THREE.MeshStandardMaterial({
    color: 0x161a24,
    metalness: 0.7,
    roughness: 0.38,
  });
  const steelWire = new THREE.MeshBasicMaterial({
    color: 0x454d61,
    wireframe: true,
    transparent: true,
    opacity: 0.5,
  });
  const warmLampMat = new THREE.MeshBasicMaterial({ color: 0xffb36b });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2b24 });

  // 4 jacket legs
  const legGeo = new THREE.CylinderGeometry(0.18, 0.24, 5.4, 8);
  [
    [-2.4, -1.6],
    [2.4, -1.6],
    [-2.4, 1.6],
    [2.4, 1.6],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, steelDark);
    leg.position.set(lx, 2.7, lz);
    rigGroup.add(leg);
  });

  // Main deck + upper deck
  const deck1 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.45, 4.2), steelDark);
  deck1.position.set(0, 4.9, 0);
  rigGroup.add(deck1);

  const deck2 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.9, 3.0), steelDark);
  deck2.position.set(-0.4, 5.6, -0.2);
  rigGroup.add(deck2);

  // Helipad cantilever
  const helipad = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.12, 16), steelDark);
  helipad.position.set(-3.6, 5.25, 1.1);
  rigGroup.add(helipad);

  // Tapered 3D Drilling Derrick Tower (solid core + lattice wireframe)
  const derrickGeo = new THREE.CylinderGeometry(0.32, 1.15, 7.6, 4, 5, true);
  const derrickSolid = new THREE.Mesh(derrickGeo, steelWire);
  derrickSolid.position.set(0.6, 9.8, 0);
  rigGroup.add(derrickSolid);

  // Derrick corner beams
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.35, 0.75), steelDark);
  crown.position.set(0.6, 13.7, 0);
  rigGroup.add(crown);

  // Red aviation beacon on top of derrick
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), beaconMat);
  beacon.position.set(0.6, 14.1, 0);
  rigGroup.add(beacon);

  // Flare boom angled out
  const flareBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 4.4, 6), steelDark);
  flareBoom.position.set(3.8, 6.8, -0.6);
  flareBoom.rotation.z = -0.95;
  rigGroup.add(flareBoom);

  const flareTip = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), beaconMat);
  flareTip.position.set(5.55, 8.1, -0.6);
  rigGroup.add(flareTip);

  // Deck work lights
  [
    [-2.2, 5.3, 1.9],
    [0.0, 5.3, 1.9],
    [2.2, 5.3, 1.9],
    [-1.4, 6.2, 1.2],
  ].forEach(([wx, wy, wz]) => {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), warmLampMat);
    lamp.position.set(wx, wy, wz);
    rigGroup.add(lamp);
  });

  scene.add(rigGroup);

  // ------------------------------------------------------------------
  // 4. Floating 3D Geometric Systems Nodes (Digital Systems Motif)
  // ------------------------------------------------------------------
  const nodesGroup = new THREE.Group();
  const nodeGeo = new THREE.OctahedronGeometry(0.55, 0);
  const nodeMat = new THREE.MeshBasicMaterial({
    color: 0xf4f2ee,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const nodeAccentMat = new THREE.MeshBasicMaterial({
    color: 0xe0231c,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
  });

  const floatingNodes = [];
  const nodeCoords = [
    [-9, 4.8, 2, 1.1, false],
    [-5.5, 1.8, -4, 0.85, true],
    [-12, 7.2, -10, 1.6, false],
    [13, 2.6, 1, 0.9, true],
    [3.2, 8.4, -12, 1.35, false],
    [-3.8, 6.5, -16, 1.2, false],
  ];

  nodeCoords.forEach(([x, y, z, scale, isAccent], i) => {
    const mesh = new THREE.Mesh(nodeGeo, isAccent ? nodeAccentMat : nodeMat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale);
    nodesGroup.add(mesh);
    floatingNodes.push({
      mesh,
      baseY: y,
      speed: 0.4 + i * 0.12,
      phase: i * 1.1,
    });
  });
  scene.add(nodesGroup);

  // ------------------------------------------------------------------
  // 5. Rising 3D Vermilion Embers (Kage Particle Field)
  // ------------------------------------------------------------------
  const emberCount = 260;
  const emberPos = new Float32Array(emberCount * 3);
  const emberVel = new Float32Array(emberCount);

  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 46;
    emberPos[i * 3 + 1] = Math.random() * 22 - 2;
    emberPos[i * 3 + 2] = (Math.random() - 0.5) * 42 - 6;
    emberVel[i] = 0.012 + Math.random() * 0.025;
  }

  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
  const emberMat = new THREE.PointsMaterial({
    color: 0xff4136,
    size: 0.18,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const emberPoints = new THREE.Points(emberGeo, emberMat);
  scene.add(emberPoints);

  // ------------------------------------------------------------------
  // Interaction State (Scroll flight + Mouse Parallax)
  // ------------------------------------------------------------------
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollProgress = 0;
  let targetScroll = 0;

  function updateScroll() {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  }

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (isPaused) renderFrame(0);
  });

  // Animation loop
  function renderFrame(timeMs) {
    const t = timeMs * 0.001;

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    scrollProgress += (targetScroll - scrollProgress) * 0.06;

    // Animate 3D Ocean / Reservoir Waves
    const pos = oceanGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const wave =
        Math.sin(vx * 0.14 + t * 0.75) * 0.42 +
        Math.cos(vz * 0.16 - t * 0.55) * 0.34;
      pos.setY(i, oceanBaseY[i] + wave);
    }
    pos.needsUpdate = true;

    // Animate Floating 3D System Nodes
    for (let i = 0; i < floatingNodes.length; i++) {
      const n = floatingNodes[i];
      n.mesh.rotation.y = t * 0.35 * n.speed + n.phase;
      n.mesh.rotation.x = t * 0.2 * n.speed;
      n.mesh.position.y = n.baseY + Math.sin(t * n.speed + n.phase) * 0.45;
    }

    // Animate Rising Embers
    if (!isPaused) {
      const ep = emberGeo.attributes.position;
      for (let i = 0; i < emberCount; i++) {
        let y = ep.getY(i) + emberVel[i];
        if (y > 20) y = -2;
        ep.setY(i, y);
      }
      ep.needsUpdate = true;
    }

    // Subtle beacon & flare pulse
    const pulse = 0.75 + 0.25 * Math.sin(t * 2.6);
    rigGlowLight.intensity = 2.6 + pulse * 0.9;

    // Scroll-driven 3D Camera Choreography
    const camX = Math.sin(scrollProgress * Math.PI * 1.15) * 6.5 + pointer.x * 1.8;
    const camY = 4.2 + scrollProgress * 4.8 - pointer.y * 1.1;
    const camZ = 22 - scrollProgress * 12.5;
    camera.position.set(camX, camY, camZ);
    camera.lookAt(2.2 - scrollProgress * 2.5, 2.2 + scrollProgress * 1.2, -7.5);

    renderer.render(scene, camera);
  }

  function animate(timeMs) {
    renderFrame(timeMs);
    if (!isPaused) {
      rafId = requestAnimationFrame(animate);
    }
  }

  function syncButtonState() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-pressed", String(isPaused));
    const lang = document.documentElement.lang === "en" ? "en" : "id";
    toggleBtn.textContent = isPaused
      ? lang === "en"
        ? "Resume 3D"
        : "Lanjutkan 3D"
      : lang === "en"
      ? "Pause 3D"
      : "Jeda 3D";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      syncButtonState();
      if (isPaused) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderFrame(0);
      } else {
        rafId = requestAnimationFrame(animate);
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!isPaused && !rafId) {
      rafId = requestAnimationFrame(animate);
    }
  });

  document.addEventListener("portfolio:langchange", syncButtonState);

  syncButtonState();
  if (isPaused) {
    renderFrame(0);
  } else {
    rafId = requestAnimationFrame(animate);
  }
})();
