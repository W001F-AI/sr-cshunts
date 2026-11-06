// ================================================================
// ORANGE SR ENCYCLOPEDIA · 3D HERO MOBILE-FIRST SPLASH ARCHITECTURE
// Ultra-optimized Three.js r170 WebGL Engine with Immediate Shutdown
// ================================================================
(function initSplashHero() {
  const THREE = window.THREE;
  if (!THREE) {
    window.addEventListener('DOMContentLoaded', initSplashHero, { once: true });
    window.addEventListener('load', initSplashHero, { once: true });
    return;
  }
  const splashScreen = document.getElementById('splashScreen');
  if (!splashScreen) return;

  // Check URL params: if skipSplash or direct app deep-link, bypass immediately
  const params = new URLSearchParams(window.location.search);
  if (params.has('skipSplash') || window.location.hash === '#app' || window.location.hash.startsWith('#homeNav')) {
    if (typeof window.hideSplash === 'function') {
      window.hideSplash();
    } else {
      splashScreen.style.display = 'none';
    }
    return;
  }

  // DOM Elements
  const glCanvas = document.getElementById('splashGl');
  const dustCanvas = document.getElementById('splashDust');
  const word0 = document.getElementById('splashWord0');
  const eyebrow = document.getElementById('splashEyebrow');
  const flare = document.getElementById('splashFlare');
  const SECTOR_PINS = [
    { id: 'sr', label: 'Orange Core · SR', u: 0.15, v: 0.41, tab: 'sr' },
    { id: 'premier', label: 'Premier VIP 👑', u: 0.45, v: 0.56, tab: 'premier' },
    { id: 'dsl', label: 'Home 5G & DSL 🌐', u: 0.85, v: 0.72, tab: 'dsl' },
    { id: 'hunts', label: 'CS Hunts 📞', u: 0.62, v: 0.35, tab: 'hunts' }
  ];

  const pinElements = {};
  let selectedTargetTab = 'home';

  document.querySelectorAll('.splash-pin-item').forEach(el => {
    const sec = el.getAttribute('data-sector');
    if (sec) {
      pinElements[sec] = el;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        onPinSelect(sec);
      });
      el.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        onPinSelect(sec);
      }, { passive: true });
    }
  });

  function onPinSelect(sec) {
    if (isDiving) return;
    const pinData = SECTOR_PINS.find(p => p.id === sec);
    if (!pinData) return;

    selectedTargetTab = pinData.tab;

    // Highlight selected pin
    Object.values(pinElements).forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-sector') === sec));

    // Smoothly turn planet towards the target
    const targetDir = dir(pinData.u, pinData.v);
    const targetYaw = faceYaw(targetDir);
    const targetLat = faceLat(targetDir);

    let dyaw = (targetYaw - yaw) % (Math.PI * 2);
    if (dyaw > Math.PI) dyaw -= Math.PI * 2;
    if (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += dyaw * 0.85;
    pitch = targetLat;

    diveAndEnter();
  }
  const startBtn = document.getElementById('startJourneyBtn');

  if (!glCanvas || !dustCanvas) return;

  // Mobile detection & DPR calibration for 60-120fps fluid performance
  const isMobile = window.innerWidth <= 768 || ('ontouchstart' in window);
  const maxDPR = isMobile ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 1.5);

  let W = window.innerWidth;
  let H = window.innerHeight;

  // 1. Three.js Scene Setup
  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: glCanvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL init fallback:', err);
    return;
  }

  renderer.setPixelRatio(maxDPR);
  renderer.setSize(W, H);

  const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -2e5, 2e5);
  camera.position.z = 1000;

  const scene = new THREE.Scene();
  const planetGroup = new THREE.Group();
  const tiltGroup = new THREE.Group();
  const spinGroup = new THREE.Group();

  scene.add(planetGroup);
  planetGroup.add(tiltGroup);
  tiltGroup.add(spinGroup);

  // Direction Vector helper
  const THARSIS = { u: 0.15, v: 0.41 };
  function dir(u, v) {
    const ph = 2 * Math.PI * u;
    const th = Math.PI * v;
    return new THREE.Vector3(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th));
  }
  function faceYaw(d) { return Math.atan2(-d.x, d.z); }
  function faceLat(d) { return Math.asin(d.y); }

  // 2. Planet Geometry & Shader Material (Procedural Fallback + Map)
  const sphereGeo = new THREE.SphereGeometry(1, isMobile ? 64 : 96, isMobile ? 48 : 64);

  // Procedural gradient base canvas (renders immediately under 10ms)
  const baseCvs = document.createElement('canvas');
  baseCvs.width = 256; baseCvs.height = 128;
  const bCtx = baseCvs.getContext('2d');
  const bGrad = bCtx.createLinearGradient(0, 0, 0, 128);
  bGrad.addColorStop(0, '#e57e38');
  bGrad.addColorStop(0.5, '#ab4416');
  bGrad.addColorStop(1, '#662208');
  bCtx.fillStyle = bGrad;
  bCtx.fillRect(0, 0, 256, 128);
  const fallbackTexture = new THREE.CanvasTexture(baseCvs);

  const planetMat = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: fallbackTexture },
      sun: { value: new THREE.Vector3(0.62, 0.5, 0.6).normalize() },
      hiDir: { value: dir(THARSIS.u, THARSIS.v) },
      hi: { value: 0.8 },
      hiR: { value: 0.62 },
      ready: { value: 1.0 }
    },
    vertexShader: `
      varying vec2 vUv; varying vec3 vObj; varying vec3 vN;
      void main(){
        vUv = uv;
        vObj = normalize(position);
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map; uniform vec3 sun, hiDir; uniform float hi, hiR, ready;
      varying vec2 vUv; varying vec3 vObj; varying vec3 vN;
      void main(){
        vec3 col = texture2D(map, vUv).rgb;
        col = pow(col, vec3(2.2)) * vec3(1.15, 0.76, 0.58);
        vec3 n = normalize(vN);
        float diff = max(dot(n, sun), 0.0);
        vec3 lit = col * (vec3(1.4, 1.25, 1.1) * pow(diff, 0.85) + vec3(0.2, 0.09, 0.06));
        float d = acos(clamp(dot(normalize(vObj), hiDir), -1.0, 1.0));
        float m = smoothstep(hiR, hiR - 0.04, d);
        lit = mix(lit, vec3(1.0, 0.45, 0.1) * (0.4 + diff * 1.1), m * 0.7);
        float fres = pow(1.0 - max(vN.z, 0.0), 3.0);
        lit += vec3(1.0, 0.55, 0.25) * fres * (0.08 + diff * 0.5);
        gl_FragColor = vec4(pow(lit, vec3(1.0 / 2.2)), 1.0) * ready;
      }
    `
  });

  const planetMesh = new THREE.Mesh(sphereGeo, planetMat);
  spinGroup.add(planetMesh);

  // 3. Atmosphere Halo
  const atmoGeo = new THREE.SphereGeometry(1.12, 32, 24);
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: {
      sun: { value: new THREE.Vector3(0.62, 0.5, 0.6).normalize() },
      ready: { value: 1.0 }
    },
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec3 vN;
      void main(){
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 sun; uniform float ready; varying vec3 vN;
      void main(){
        float z = clamp(-vN.z, 0.0, 1.0), a = smoothstep(0.0, 0.55, z);
        float s = 0.55 + 0.6 * max(dot(-vN * vec3(1.,1.,0.), normalize(sun * vec3(1.,1.,0.))), 0.0);
        a = pow(a, 2.4) * s * 0.65;
        gl_FragColor = vec4(vec3(1.0, 0.62, 0.35), a * ready);
      }
    `
  });
  const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
  planetGroup.add(atmoMesh);

  // 4. Asynchronous High-Res Texture Loading with Orange Badge Stamped
  const P = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_';
  const MAP_URL = P + '20261031_030432_a1948696-c1d5-4468-845e-7d1291f80943.png&w=1600&q=85';

  const mapImg = new Image();
  mapImg.crossOrigin = 'anonymous';
  mapImg.src = MAP_URL;
  mapImg.onload = () => {
    try {
      const cW = 1600, cH = 800;
      const cvs = document.createElement('canvas');
      cvs.width = cW; cvs.height = cH;
      const ctx = cvs.getContext('2d');
      ctx.drawImage(mapImg, 0, 0, cW, cH);

      // Top/bottom pinch fix
      const ph = cH * 0.04;
      const topGrad = ctx.createLinearGradient(0, 0, 0, ph);
      topGrad.addColorStop(0, '#e9dfd2');
      topGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, cW, ph);

      const botGrad = ctx.createLinearGradient(0, cH - ph, 0, cH);
      botGrad.addColorStop(0, 'transparent');
      botGrad.addColorStop(1, '#e9dfd2');
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, cH - ph, cW, ph);

      // Stamp Orange 3D Badge on Tharsis (u: 0.15, v: 0.41)
      const tx = cW * THARSIS.u;
      const ty = cH * THARSIS.v;
      ctx.save();
      ctx.shadowColor = '#ff7900';
      ctx.shadowBlur = 24;
      ctx.fillStyle = '#ff7900';
      ctx.beginPath();
      ctx.roundRect(tx - 26, ty - 26, 52, 52, 8);
      ctx.fill();

      // Front white text 'ORANGE'
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ORANGE', tx, ty + 10);

      // 'TM'
      ctx.font = '700 6px Montserrat, sans-serif';
      ctx.fillText('TM', tx + 18, ty);

      // Floating Badge 'SR'
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#0b0d10';
      ctx.beginPath();
      ctx.roundRect(tx + 5, ty + 10, 28, 16, 5);
      ctx.fill();
      ctx.strokeStyle = '#ff7900';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#ff7900';
      ctx.font = '900 9px Outfit, sans-serif';
      ctx.fillText('SR', tx + 19, ty + 18);
      ctx.restore();

      const newTex = new THREE.CanvasTexture(cvs);
      newTex.colorSpace = THREE.NoColorSpace;
      newTex.wrapS = THREE.RepeatWrapping;
      planetMat.uniforms.map.value = newTex;
    } catch (e) {
      console.warn('Texture stamp fallback:', e);
    }
  };

  // 5. Dust Simulation (Optimized: 16 motes on mobile, 26 on desktop)
  const dustCtx = dustCanvas.getContext('2d');
  const DUST_COUNT = isMobile ? 16 : 26;
  const dustSprite = document.createElement('canvas');
  dustSprite.width = 32; dustSprite.height = 32;
  const sCtx = dustSprite.getContext('2d');
  const radG = sCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  radG.addColorStop(0, 'rgba(255,214,170,0.9)');
  radG.addColorStop(0.4, 'rgba(255,180,120,0.35)');
  radG.addColorStop(1, 'transparent');
  sCtx.fillStyle = radG;
  sCtx.fillRect(0, 0, 32, 32);

  const dustMotes = Array.from({ length: DUST_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 2 + Math.random() * 12,
    s: 0.005 + Math.random() * 0.01,
    p: Math.random() * 6.28
  }));

  dustCanvas.width = W * maxDPR;
  dustCanvas.height = H * maxDPR;
  dustCtx.scale(maxDPR, maxDPR);

  // 6. Interactive Physics & Drag
  let yaw = faceYaw(dir(0.4, 0.5));
  let pitch = 0.16;
  let vy = 0;
  let isDragging = false;
  let dragStart = { x: 0, y: 0 };
  let dragDist = 0;
  let lastDragTime = 0;

  // Touch & Pointer Listeners
  glCanvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragStart = { x: e.clientX, y: e.clientY };
    dragDist = 0;
    glCanvas.classList.add('drag');
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    dragDist += Math.hypot(dx, dy);

    const R0 = isMobile ? Math.min(W * 0.32, 135) : Math.min(H * 0.28, W * 0.18);
    const k = 1.1 / R0;
    yaw += dx * k;
    pitch = Math.min(Math.max(pitch + dy * k, -0.9), 0.9);
    vy = dx * k * 0.2;

    dragStart = { x: e.clientX, y: e.clientY };
    lastDragTime = performance.now() * 0.001;
  }, { passive: true });

  window.addEventListener('pointerup', (e) => {
    if (isDragging) {
      isDragging = false;
      glCanvas.classList.remove('drag');
      // If clicked on the planet without dragging, trigger dive into tool
      if (dragDist < 6 && !isDiving) {
        const dx = e.clientX - currentCx;
        const dy = e.clientY - currentCy;
        if (Math.hypot(dx, dy) <= currentR * 1.05) {
          diveAndEnter();
        }
      }
    }
  }, { passive: true });

  // 7. Dive Animation & Auto-Shutdown Architecture
  let isDiving = false;
  let diveStartTime = 0;
  let diveDuration = 450; // ms
  let rafId = null;
  let isTerminated = false;

  function diveAndEnter() {
    if (isDiving || isTerminated) return;
    isDiving = true;
    diveStartTime = performance.now();

    // Trigger splash hide sequence in app.js
    if (typeof window.hideSplash === 'function') {
      window.hideSplash();
    } else {
      splashScreen.classList.add('hiding');
      setTimeout(() => {
        splashScreen.style.display = 'none';
      }, 550);
    }

    // Activate the targeted tab inside the tool (default HOME)
    const tabToOpen = selectedTargetTab || 'home';
    if (typeof window.activateTab === 'function') {
      setTimeout(() => {
        window.activateTab(tabToOpen);
        if (tabToOpen !== 'home') {
          const sec = document.getElementById(`${tabToOpen}Section`);
          if (sec) {
            window.scrollTo({ top: Math.max(0, sec.offsetTop - 80), behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 350);
    }

    // Completely terminate WebGL render loop after dive to ensure 0% CPU/GPU overhead
    setTimeout(() => {
      terminate();
    }, 550);
  }

  function terminate() {
    if (isTerminated) return;
    isTerminated = true;
    if (rafId) cancelAnimationFrame(rafId);
    try {
      sphereGeo.dispose();
      atmoGeo.dispose();
      planetMat.dispose();
      atmoMat.dispose();
      fallbackTexture.dispose();
      renderer.dispose();
    } catch (e) {
      // safe cleanup
    }
    // Free canvas DOM
    glCanvas.style.display = 'none';
    dustCanvas.style.display = 'none';
  }

  // Hook Start Journey button (ALWAYS goes to HOME dashboard)
  if (startBtn) {
    startBtn.addEventListener('click', (e) => {
      e.preventDefault();
      selectedTargetTab = 'home';
      diveAndEnter();
    });
    startBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      selectedTargetTab = 'home';
      diveAndEnter();
    }, { passive: false });
  }

  // 8. Main 60fps Loop
  let currentCx = W / 2, currentCy = H * 0.36, currentR = 120;
  let lastNow = performance.now();

  function render(now) {
    if (isTerminated) return;
    rafId = requestAnimationFrame(render);

    const dt = Math.min((now - lastNow) * 0.001, 0.05);
    lastNow = now;
    const t = now * 0.001;

    // Mobile layout dimensions:
    // In mobile portrait, the planet sits comfortably in upper half (36% from top)
    const portrait = H > W;
    const R0 = portrait ? Math.min(W * 0.32, 135) : Math.min(H * 0.28, W * 0.18);
    let cx = W * 0.5;
    let cy = portrait ? H * 0.36 : H * 0.45;
    let R = R0;

    // Dive interpolation
    if (isDiving) {
      const p = Math.min((now - diveStartTime) / diveDuration, 1.0);
      const ease = 1 - Math.pow(1 - p, 3);
      R = R0 * (1.0 + ease * 4.2);
      planetMat.uniforms.ready.value = 1.0 - ease;
      atmoMat.uniforms.ready.value = 1.0 - ease;
      if (word0) word0.style.opacity = `${(1.0 - ease) * 0.9}`;
      if (eyebrow) eyebrow.style.opacity = `${(1.0 - ease)}`;
      Object.values(pinElements).forEach(el => el.style.opacity = `${(1.0 - ease)}`);
      if (flare) flare.style.opacity = `${(1.0 - ease)}`;
    }

    currentCx = cx; currentCy = cy; currentR = R;

    planetGroup.position.set(cx - W / 2, H / 2 - cy, 0);
    planetGroup.scale.setScalar(R);

    // Continuous smooth rotation
    if (!isDragging && (t - lastDragTime > 1.2)) {
      yaw += dt * (isDiving ? 0.8 : 0.09);
    }
    if (isDragging) {
      yaw += vy;
      vy *= Math.exp(-dt * 4);
    }

    tiltGroup.rotation.x = pitch;
    spinGroup.rotation.y = yaw;

    // Project all 4 Sector Pins in 3D
    SECTOR_PINS.forEach(p => {
      const el = pinElements[p.id];
      if (!el) return;
      if (isDiving) {
        el.style.opacity = '0';
        return;
      }

      const worldDir = dir(p.u, p.v)
        .applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
        .applyAxisAngle(new THREE.Vector3(1, 0, 0), pitch);

      // Only show when facing the camera (z > 0.12)
      if (worldDir.z > 0.12) {
        const px = cx + worldDir.x * R;
        const py = cy - worldDir.y * R;
        el.style.transform = `translate(${px}px, ${py}px)`;
        const alpha = Math.min((worldDir.z - 0.12) * 3.5, 1.0);
        el.style.opacity = `${alpha}`;
        el.style.pointerEvents = 'auto';
      } else {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
      }
    });

    // Position word0 and eyebrow
    if (word0 && !isDiving) {
      word0.style.transform = `translate(-50%, -50%)`;
      word0.style.top = `${cy}px`;
    }
    if (flare && !isDiving) {
      flare.style.transform = `translate(${cx + R * 0.7}px, ${cy - R * 0.6}px)`;
    }

    // Render 3D Scene
    renderer.render(scene, camera);

    // Render Dust Simulation
    dustCtx.clearRect(0, 0, W, H);
    if (!isDiving) {
      dustMotes.forEach(m => {
        const x = (((m.x + t * m.s + 2) % 1.1) - 0.05) * W;
        const y = (m.y + Math.sin(t * 0.3 + m.p) * 0.02) * H;
        const alpha = 0.25 + 0.35 * Math.pow(Math.sin(t * 0.7 + m.p), 2);
        dustCtx.globalAlpha = alpha;
        dustCtx.drawImage(dustSprite, x - m.r, y - m.r, m.r * 2, m.r * 2);
      });
    }
  }

  // Window Resize (Throttled for mobile rotations)
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (isTerminated) return;
      W = window.innerWidth;
      H = window.innerHeight;
      renderer.setSize(W, H);
      camera.left = -W / 2;
      camera.right = W / 2;
      camera.top = H / 2;
      camera.bottom = -H / 2;
      camera.updateProjectionMatrix();

      dustCanvas.width = W * maxDPR;
      dustCanvas.height = H * maxDPR;
      dustCtx.scale(maxDPR, maxDPR);
    }, 150);
  }, { passive: true });

  // Start Loop
  rafId = requestAnimationFrame(render);
})();
