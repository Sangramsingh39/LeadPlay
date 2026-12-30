/* ==========================================================================
   LEADPLAY — Interactive 3D Globe, Geographically Accurate World Map,
   Procedural Scene Stories & Tech Visualizers (visualizations.js)
   ========================================================================== */

(function () {
  'use strict';

  const reducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Helper: Load local TopoJSON world-atlas data once
     ------------------------------------------------------------------------ */
  let worldAtlasPromise = null;
  function loadWorldGeo() {
    if (worldAtlasPromise) return worldAtlasPromise;
    worldAtlasPromise = fetch('assets/vendor/countries-110m.json')
      .then((r) => r.json())
      .then((topo) => {
        if (window.topojson && topo.objects && topo.objects.countries) {
          return window.topojson.feature(topo, topo.objects.countries);
        }
        return null;
      })
      .catch(() => null);
    return worldAtlasPromise;
  }

  /* ------------------------------------------------------------------------
     1. THREE.JS REALISTIC 3D EARTH GLOBE (Scene 01 Hero)
        Draws geographically accurate continents from world-atlas onto an
        equirectangular canvas texture with glowing city lights, red orbital
        pathways, pulsing signal arcs, Fresnel atmospheric rim & parallax.
     ------------------------------------------------------------------------ */
  async function initHeroGlobe(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Graceful WebGL fallback
    let canWebGL = false;
    try {
      const testCanvas = document.createElement('canvas');
      canWebGL = Boolean(
        window.THREE &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch (e) {
      canWebGL = false;
    }

    const geo = await loadWorldGeo();
    if (!canWebGL) {
      initFallback2DGlobe(container, geo);
      return;
    }

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      initFallback2DGlobe(container, geo);
      return;
    }
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0.25, 3.35);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Generate high-res equirectangular Earth texture from real countries TopoJSON
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 2048;
    texCanvas.height = 1024;
    const ctx = texCanvas.getContext('2d');

    // Deep obsidian ocean gradient
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, 1024);
    oceanGrad.addColorStop(0, '#0B0D14');
    oceanGrad.addColorStop(0.5, '#070910');
    oceanGrad.addColorStop(1, '#0A0B12');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 2048, 1024);

    // Subtle ocean latitude/longitude graticule
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 15) {
      const x = ((lon + 180) / 360) * 2048;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke();
    }
    for (let lat = -90; lat <= 90; lat += 15) {
      const y = ((90 - lat) / 180) * 1024;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(2048, y); ctx.stroke();
    }

    const project = (lon, lat) => [((lon + 180) / 360) * 2048, ((90 - lat) / 180) * 1024];

    // Draw accurate landmasses
    if (geo && geo.features) {
      const drawRing = (ring) => {
        let prevLon = null;
        ring.forEach((pt, idx) => {
          const [x, y] = project(pt[0], pt[1]);
          if (idx === 0 || (prevLon !== null && Math.abs(pt[0] - prevLon) > 180)) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          prevLon = pt[0];
        });
      };
      ctx.beginPath();
      geo.features.forEach((f) => {
        const g = f.geometry;
        if (!g) return;
        if (g.type === 'Polygon') {
          g.coordinates.forEach(drawRing);
        } else if (g.type === 'MultiPolygon') {
          g.coordinates.forEach((poly) => poly.forEach(drawRing));
        }
      });
      const landGrad = ctx.createLinearGradient(0, 0, 2048, 1024);
      landGrad.addColorStop(0, '#1D2230');
      landGrad.addColorStop(0.5, '#262938');
      landGrad.addColorStop(1, '#1B1E2A');
      ctx.fillStyle = landGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 77, 88, 0.34)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Dotted topographic city texture inside continents
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(203, 213, 225, 0.14)';
      for (let x = 0; x < 2048; x += 14) {
        for (let y = 0; y < 1024; y += 14) {
          ctx.fillRect(x, y, 2, 2);
        }
      }
      ctx.restore();
    }

    // Major business hub city-light glows (illustrative global hubs)
    const hubs = [
      { name: 'United States (East)', lon: -74.0, lat: 40.7, primary: true },
      { name: 'United States (West)', lon: -122.4, lat: 37.8, primary: true },
      { name: 'United States (Central)', lon: -87.6, lat: 41.8, primary: false },
      { name: 'London', lon: -0.1, lat: 51.5, primary: false },
      { name: 'Frankfurt', lon: 8.7, lat: 50.1, primary: false },
      { name: 'Dubai', lon: 55.3, lat: 25.2, primary: false },
      { name: 'India', lon: 72.8, lat: 19.0, primary: true },
      { name: 'Singapore', lon: 103.8, lat: 1.3, primary: true },
      { name: 'Manila', lon: 121.0, lat: 14.6, primary: false },
      { name: 'Jakarta', lon: 106.8, lat: -6.2, primary: false },
      { name: 'Tokyo', lon: 139.7, lat: 35.7, primary: false },
      { name: 'Sydney', lon: 151.2, lat: -33.9, primary: true },
      { name: 'Melbourne', lon: 144.9, lat: -37.8, primary: false },
      { name: 'Toronto', lon: -79.4, lat: 43.7, primary: false }
    ];

    hubs.forEach((h) => {
      const [x, y] = project(h.lon, h.lat);
      const r = h.primary ? 26 : 16;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, h.primary ? 'rgba(255, 77, 88, 0.95)' : 'rgba(255, 255, 255, 0.72)');
      g.addColorStop(0.35, h.primary ? 'rgba(255, 59, 71, 0.36)' : 'rgba(148, 163, 184, 0.25)');
      g.addColorStop(1, 'rgba(255, 59, 71, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });

    const earthTex = new THREE.CanvasTexture(texCanvas);
    earthTex.anisotropy = 4;

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const sphereGeo = new THREE.SphereGeometry(1.12, 64, 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.52,
      metalness: 0.28,
      emissive: new THREE.Color('#1A090C'),
      emissiveIntensity: 0.35
    });
    const earthMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(earthMesh);

    // Subtle atmospheric Fresnel glow halo
    const atmoGeo = new THREE.SphereGeometry(1.18, 64, 64);
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      uniforms: {
        glowColor: { value: new THREE.Color('#FF3B47') }
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(glowColor, intensity * 0.72);
        }
      `
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);

    // Convert lon/lat to 3D sphere coordinates (aligned with CanvasTexture equirectangular UV)
    function latLonToVec3(lon, lat, radius) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -radius * Math.sin(phi) * Math.cos(theta);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    }

    // 3D Hub Beacons
    const beaconGroup = new THREE.Group();
    earthMesh.add(beaconGroup);
    const pulseMeshes = [];
    hubs.forEach((h, i) => {
      const pos = latLonToVec3(h.lon, h.lat, 1.132);
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(h.primary ? 0.022 : 0.014, 16, 16),
        new THREE.MeshBasicMaterial({ color: h.primary ? 0xFF4D58 : 0xFFFFFF })
      );
      dot.position.copy(pos);
      beaconGroup.add(dot);

      if (h.primary) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.028, 0.044, 24),
          new THREE.MeshBasicMaterial({
            color: 0xFF3B47,
            transparent: true,
            opacity: 0.75,
            side: THREE.DoubleSide
          })
        );
        ring.position.copy(pos);
        ring.lookAt(pos.clone().multiplyScalar(2));
        beaconGroup.add(ring);
        pulseMeshes.push({ mesh: ring, offset: i * 0.7 });
      }
    });

    // Curved Communication Signal Arcs & Moving Pulses
    const arcPairs = [
      [0, 3], [0, 1], [3, 6], [6, 7], [7, 11], [1, 10], [10, 7], [0, 6], [4, 5], [5, 7], [7, 8], [11, 1]
    ];
    const movingSignals = [];
    arcPairs.forEach(([aIdx, bIdx], idx) => {
      const a = latLonToVec3(hubs[aIdx].lon, hubs[aIdx].lat, 1.13);
      const b = latLonToVec3(hubs[bIdx].lon, hubs[bIdx].lat, 1.13);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dist = a.distanceTo(b);
      mid.normalize().multiplyScalar(1.13 + Math.min(0.46, dist * 0.24));

      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const pts = curve.getPoints(48);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0xFF3B47 : 0xCBD5E1,
        transparent: true,
        opacity: idx % 2 === 0 ? 0.58 : 0.26
      });
      earthMesh.add(new THREE.Line(lineGeo, lineMat));

      const signal = new THREE.Mesh(
        new THREE.SphereGeometry(0.014, 12, 12),
        new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xFFFFFF : 0xFF4D58 })
      );
      earthMesh.add(signal);
      movingSignals.push({ curve, mesh: signal, speed: 0.14 + (idx % 4) * 0.045, t: idx * 0.13 });
    });

    // Sleek tilted orbital ring pathways
    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.004, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0xFF3B47, transparent: true, opacity: 0.35 })
    );
    orbit1.rotation.x = Math.PI * 0.42;
    orbit1.rotation.y = Math.PI * 0.14;
    globeGroup.add(orbit1);

    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.56, 0.0025, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x94A3B8, transparent: true, opacity: 0.18 })
    );
    orbit2.rotation.x = -Math.PI * 0.34;
    orbit2.rotation.z = Math.PI * 0.22;
    globeGroup.add(orbit2);

    // Subtle surrounding star/data field
    const starCount = 260;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 2.4 + Math.random() * 2.8;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      starPos[i * 3 + 2] = r * Math.cos(ph);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xE4E4E7, size: 0.018, transparent: true, opacity: 0.45 })
    );
    scene.add(stars);

    // Lighting
    scene.add(new THREE.AmbientLight(0x8892AA, 0.9));
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.5);
    keyLight.position.set(4, 2.5, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xFF3B47, 2.6, 12);
    rimLight.position.set(-2.5, 1.2, 2.0);
    scene.add(rimLight);
    const backLight = new THREE.DirectionalLight(0x60A5FA, 0.55);
    backLight.position.set(-3, -2, -3);
    scene.add(backLight);

    // Initial rotation framing India/SE Asia/Australia/US transition nicely
    earthMesh.rotation.y = -2.45;
    globeGroup.rotation.x = 0.24;

    let pointerX = 0;
    let pointerY = 0;
    container.addEventListener('pointermove', (e) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.32;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.20;
    });

    const onResize = () => {
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause loop when hidden or offscreen
    let isVisible = true;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      obs.observe(container);
    }

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (document.hidden || !isVisible) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (!reducedMotion()) {
        earthMesh.rotation.y += dt * 0.085;
        orbit1.rotation.z += dt * 0.06;
        orbit2.rotation.z -= dt * 0.04;
        stars.rotation.y -= dt * 0.012;

        movingSignals.forEach((s) => {
          s.t = (s.t + dt * s.speed) % 1;
          s.mesh.position.copy(s.curve.getPoint(s.t));
        });

        pulseMeshes.forEach((p) => {
          const phase = (elapsed * 1.1 + p.offset) % 1;
          const sc = 1 + phase * 1.55;
          p.mesh.scale.set(sc, sc, sc);
          p.mesh.material.opacity = (1 - phase) * 0.72;
        });

        globeGroup.rotation.y += (pointerX - globeGroup.rotation.y) * 0.04;
        globeGroup.rotation.x += (0.24 + pointerY - globeGroup.rotation.x) * 0.04;
      }

      renderer.render(scene, camera);
    }
    animate();
  }

  function initFallback2DGlobe(container, geo) {
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 560;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    container.innerHTML = '';
    container.appendChild(canvas);
    drawAccurateWorldMapCanvas(canvas, geo, { focusArcs: true });
  }

  /* ------------------------------------------------------------------------
     2. GLOBAL MARKET REACH — Interactive Regional World Map
        Uses real TopoJSON country boundaries (assets/vendor/countries-110m.json).
        Strictly NO red/pink map accents.
        Primary: APAC (Green), Europe (Golden Yellow), MENA (Teal)
        Secondary: United States (Blue), Other Global Markets (Light Grey)
     ------------------------------------------------------------------------ */
  const MAP_REGIONS = {
    apac: {
      key: 'apac',
      label: 'APAC',
      tier: 'Primary Market',
      fill: '#48A868',
      hover: '#348950',
      stroke: '#2F7B49',
      marker: '#2F7B49',
      summary: 'India, Australia, New Zealand, Singapore, Southeast Asia & East Asia',
      lon: 103.5,
      lat: 16.0,
      labelDx: 8,
      labelDy: 4,
      order: 0
    },
    europe: {
      key: 'europe',
      label: 'Europe',
      tier: 'Primary Market',
      fill: '#E8BD42',
      hover: '#CF9F1F',
      stroke: '#B38818',
      marker: '#9F7610',
      summary: 'Western, Northern, Southern & Central Europe including UK, Germany, France, Nordics',
      lon: 14.0,
      lat: 51.0,
      labelDx: 8,
      labelDy: 4,
      order: 1
    },
    mena: {
      key: 'mena',
      label: 'MENA',
      tier: 'Primary Market',
      fill: '#32A6A0',
      hover: '#238782',
      stroke: '#1D736E',
      marker: '#1A6662',
      summary: 'UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain, Egypt & North Africa',
      lon: 36.0,
      lat: 26.0,
      labelDx: 8,
      labelDy: 4,
      order: 2
    },
    us: {
      key: 'us',
      label: 'United States',
      tier: 'Secondary Market',
      fill: '#6495D9',
      hover: '#4776BC',
      stroke: '#3B65A3',
      marker: '#2E5590',
      summary: 'Additional outreach across United States enterprise technology markets',
      lon: -98.5,
      lat: 39.8,
      labelDx: 0,
      labelDy: -13,
      order: 3
    },
    other: {
      key: 'other',
      label: 'Other Global Markets',
      tier: 'Secondary Market',
      fill: '#D8DCE2',
      hover: '#C3C9D2',
      stroke: '#AEB6C2',
      marker: '#7B8494',
      summary: 'Canada, Latin America, Sub-Saharan Africa & other international regions',
      lon: -60.0,
      lat: -14.0,
      labelDx: 0,
      labelDy: 0,
      order: 4
    }
  };

  // Mutually exclusive ISO-3166 numeric country classification (zero duplicates)
  // Ambiguous boundary assumptions documented for client confirmation:
  // - Russia (643) & Central Asia (398, 417, 762, 795, 860) -> Other Global Markets
  // - Turkey (792) -> MENA; Cyprus (196) -> Europe
  // - Singapore (702) & Bahrain (048) are omitted as separate polygons in 110m low-res TopoJSON
  const REGION_IDS = {
    apac: new Set([
      '356', '036', '554', '156', '158', '392', '410', '408', '496',
      '360', '458', '608', '704', '764', '104', '116', '418', '096', '626',
      '050', '144', '524', '064', '586', '004', '598', '242', '090', '540', '548'
    ]),
    europe: new Set([
      '008', '040', '112', '056', '070', '100', '191', '196', '203', '208',
      '233', '246', '250', '276', '300', '348', '352', '372', '380', '428',
      '440', '442', '807', '498', '499', '528', '578', '616', '620', '642',
      '688', '703', '705', '724', '752', '756', '804', '826'
    ]),
    mena: new Set([
      '784', '682', '634', '512', '414', '887', '368', '364', '400', '422',
      '760', '376', '275', '792', '818', '434', '788', '012', '504', '732'
    ]),
    us: new Set(['840'])
  };

  function getFeatureRegion(feature) {
    const idStr = feature.id !== undefined && feature.id !== null ? String(feature.id).padStart(3, '0') : '';
    const name = (feature.properties && feature.properties.name) || '';
    if (REGION_IDS.us.has(idStr)) return 'us';
    if (REGION_IDS.apac.has(idStr)) return 'apac';
    if (REGION_IDS.europe.has(idStr) || name === 'Kosovo') return 'europe';
    if (REGION_IDS.mena.has(idStr)) return 'mena';
    return 'other';
  }

  function hexToRgba(hex, alpha) {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function drawAccurateWorldMapCanvas(canvas, geo, state = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Pure clean white map backdrop
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Subtle equirectangular coordinate projection with gentle vertical framing (omit Antarctica void)
    const project = (lon, lat) => [((lon + 180) / 360) * W, ((84 - lat) / 146) * H];

    // Whisper-soft neutral graticule grid
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.045)';
    ctx.lineWidth = 1;
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x] = project(lon, 0);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let lat = -40; lat <= 60; lat += 20) {
      const [, y] = project(0, lat);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    const activeRegion = state.activeRegion || null; // hover or legend lock
    const revealProg = typeof state.reveal === 'number' ? state.reveal : 1; // 0..1 sequential entrance
    const t = (state.time || 0) % 1;

    const drawRing = (ring) => {
      let prevLon = null;
      ring.forEach((pt, idx) => {
        const [x, y] = project(pt[0], pt[1]);
        if (idx === 0 || (prevLon !== null && Math.abs(pt[0] - prevLon) > 180)) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        prevLon = pt[0];
      });
    };

    const drawFeaturePath = (f) => {
      const g = f.geometry;
      if (!g) return;
      ctx.beginPath();
      if (g.type === 'Polygon') g.coordinates.forEach(drawRing);
      else if (g.type === 'MultiPolygon') g.coordinates.forEach((p) => p.forEach(drawRing));
    };

    if (geo && geo.features) {
      // Base pass: neutral countries
      geo.features.forEach((f) => {
        const idStr = f.id !== undefined ? String(f.id).padStart(3, '0') : '';
        if (idStr === '010' || idStr === '260') return; // skip Antarctica for clean enterprise framing
        const rKey = getFeatureRegion(f);
        const reg = MAP_REGIONS[rKey];
        const isHoveredFeature = state.hoveredFeature && state.hoveredFeature === f;
        const isFocus = !activeRegion || activeRegion === rKey;

        // Sequential fill progress for each region category
        const localStart = reg.order * 0.14;
        const localAlpha = Math.max(0, Math.min(1, (revealProg - localStart) / 0.30));

        // Base neutral grey underneath during sequential reveal
        drawFeaturePath(f);
        if (rKey === 'other') {
          ctx.fillStyle = activeRegion && activeRegion !== 'other' ? '#E9ECEF' : (isHoveredFeature ? reg.hover : reg.fill);
          ctx.fill();
          ctx.strokeStyle = activeRegion === 'other' ? reg.stroke : '#C6CCD6';
          ctx.lineWidth = activeRegion === 'other' ? 1.05 : 0.65;
          ctx.stroke();
        } else {
          // Neutral silhouette fading smoothly into region color
          const fillHex = (isHoveredFeature || activeRegion === rKey) ? reg.hover : reg.fill;
          const opacity = isFocus ? (0.18 + localAlpha * (activeRegion === rKey ? 0.80 : 0.72)) : 0.24;
          ctx.fillStyle = hexToRgba(fillHex, opacity);
          ctx.fill();
          ctx.strokeStyle = isFocus ? hexToRgba(reg.stroke, 0.35 + localAlpha * 0.60) : 'rgba(174,182,194,0.65)';
          ctx.lineWidth = (isHoveredFeature || activeRegion === rKey) ? 1.25 : 0.75;
          ctx.stroke();
        }
      });
    }

    // Subtle regional connection arcs using region colors (NO red!)
    const drawSubtleArc = (aKey, bKey, color) => {
      const a = MAP_REGIONS[aKey];
      const b = MAP_REGIONS[bKey];
      const [x1, y1] = project(a.lon, a.lat);
      const [x2, y2] = project(b.lon, b.lat);
      const mx = (x1 + x2) / 2;
      const my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.16;
      const alpha = (!activeRegion || activeRegion === aKey || activeRegion === bKey) ? 0.34 : 0.10;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.strokeStyle = hexToRgba(color, alpha * Math.max(0, Math.min(1, (revealProg - 0.5) / 0.4)));
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    if (revealProg > 0.55) {
      drawSubtleArc('europe', 'mena', '#32A6A0');
      drawSubtleArc('mena', 'apac', '#48A868');
    }

    // Subtle pulsing markers & crisp regional labels
    ['apac', 'europe', 'mena', 'us'].forEach((key, idx) => {
      const r = MAP_REGIONS[key];
      const [x, y] = project(r.lon, r.lat);
      const isFocus = !activeRegion || activeRegion === key;
      const localAlpha = Math.max(0, Math.min(1, (revealProg - r.order * 0.14) / 0.30));
      if (localAlpha <= 0.05) return;

      const pulse = (t + idx * 0.25) % 1;
      if (isFocus) {
        ctx.beginPath();
        ctx.arc(x, y, 5 + pulse * 17, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(r.fill, (1 - pulse) * 0.55 * localAlpha);
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(x, y, activeRegion === key ? 6.5 : 5, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(r.marker, isFocus ? localAlpha : 0.35);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label badge with white halo for razor-sharp readability
      const lx = x + r.labelDx;
      const ly = y + r.labelDy;
      ctx.font = '700 12.5px "Space Grotesk", sans-serif';
      ctx.textAlign = key === 'us' ? 'center' : 'left';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = `rgba(255,255,255,${isFocus ? 0.96 : 0.65})`;
      ctx.strokeText(r.label, lx, ly);
      ctx.fillStyle = isFocus ? '#0F172A' : 'rgba(71,85,105,0.55)';
      ctx.fillText(r.label, lx, ly);
      ctx.textAlign = 'left';
    });

    // Subtle "Other Global Markets" label over South America neutral region
    const oReg = MAP_REGIONS.other;
    const [ox, oy] = project(oReg.lon, oReg.lat);
    ctx.font = '600 11px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeText('Other Global Markets', ox, oy);
    ctx.fillStyle = activeRegion === 'other' ? '#0F172A' : '#52525B';
    ctx.fillText('Other Global Markets', ox, oy);
    ctx.textAlign = 'left';
  }

  function pointInRing(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      if (Math.abs(xi - xj) > 180) continue; // skip antimeridian wrap edge
      const intersect = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function hitTestFeature(lon, lat, geo) {
    if (!geo || !geo.features) return null;
    for (let i = geo.features.length - 1; i >= 0; i--) {
      const f = geo.features[i];
      const idStr = f.id !== undefined ? String(f.id).padStart(3, '0') : '';
      if (idStr === '010' || idStr === '260') continue;
      const g = f.geometry;
      if (!g) continue;
      if (g.type === 'Polygon') {
        if (pointInRing(lon, lat, g.coordinates[0])) return f;
      } else if (g.type === 'MultiPolygon') {
        for (const poly of g.coordinates) {
          if (pointInRing(lon, lat, poly[0])) return f;
        }
      }
    }
    return null;
  }

  async function initWorldMap(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const geo = await loadWorldGeo();
    const tooltip = document.getElementById('lpMapTooltip');
    const legendBtns = Array.from(document.querySelectorAll('#lpMapLegend [data-region-key]'));
    const isReduced = reducedMotion();

    let time = 0.15;
    let reveal = isReduced ? 1 : 0;
    let hasEntered = isReduced;
    let lockedRegion = null;
    let hoveredRegion = null;
    let hoveredFeature = null;
    let visible = true;

    const getActive = () => lockedRegion || hoveredRegion || null;

    function syncLegendUI() {
      const act = getActive();
      legendBtns.forEach((btn) => {
        const k = btn.dataset.regionKey;
        btn.classList.toggle('is-active', k === act);
        btn.classList.toggle('is-dim', Boolean(act && k !== act));
        btn.setAttribute('aria-pressed', String(k === lockedRegion));
      });
    }

    function showTooltip(clientX, clientY, rKey, countryName) {
      if (!tooltip || !rKey) return;
      const reg = MAP_REGIONS[rKey];
      const wrapRect = canvas.parentElement.getBoundingClientRect();
      tooltip.innerHTML = `
        <div class="lp-gmr-tt-top">
          <i style="background:${reg.fill};"></i>
          <strong>${countryName ? `${countryName} (${reg.label})` : reg.label}</strong>
        </div>
        <div class="lp-gmr-tt-tier">${reg.tier}</div>
        <div class="lp-gmr-tt-desc">${reg.summary}</div>
      `;
      const x = Math.max(12, Math.min(wrapRect.width - 252, clientX - wrapRect.left + 14));
      const y = Math.max(10, Math.min(wrapRect.height - 96, clientY - wrapRect.top - 16));
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
      tooltip.classList.add('is-visible');
      tooltip.setAttribute('aria-hidden', 'false');
    }

    function hideTooltip() {
      if (!tooltip) return;
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }

    // Legend interactivity (hover preview + click toggle lock)
    legendBtns.forEach((btn) => {
      const k = btn.dataset.regionKey;
      btn.addEventListener('pointerenter', () => {
        if (!lockedRegion) {
          hoveredRegion = k;
          syncLegendUI();
          draw();
        }
      });
      btn.addEventListener('pointerleave', () => {
        if (!lockedRegion) {
          hoveredRegion = null;
          syncLegendUI();
          draw();
        }
      });
      btn.addEventListener('click', () => {
        lockedRegion = lockedRegion === k ? null : k;
        hoveredRegion = null;
        syncLegendUI();
        draw();
      });
    });

    // Canvas hover & mobile tap hit-testing
    const unproject = (px, py) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (px - rect.left) / rect.width;
      const ny = (py - rect.top) / rect.height;
      return [nx * 360 - 180, 84 - ny * 146];
    };

    const handlePointer = (ev, isClick = false) => {
      const [lon, lat] = unproject(ev.clientX, ev.clientY);
      const feat = hitTestFeature(lon, lat, geo);
      if (feat) {
        const rKey = getFeatureRegion(feat);
        const cName = (feat.properties && feat.properties.name) || '';
        hoveredFeature = feat;
        hoveredRegion = rKey;
        if (isClick) lockedRegion = (lockedRegion === rKey ? null : rKey);
        canvas.style.cursor = 'pointer';
        showTooltip(ev.clientX, ev.clientY, rKey, cName);
      } else {
        hoveredFeature = null;
        hoveredRegion = null;
        if (isClick) lockedRegion = null;
        canvas.style.cursor = 'default';
        hideTooltip();
      }
      syncLegendUI();
      draw();
    };

    canvas.addEventListener('pointermove', (ev) => {
      if (ev.pointerType === 'mouse') handlePointer(ev, false);
    });
    canvas.addEventListener('click', (ev) => handlePointer(ev, true));
    canvas.addEventListener('pointerleave', () => {
      hoveredFeature = null;
      hoveredRegion = null;
      hideTooltip();
      syncLegendUI();
      draw();
    });

    function draw() {
      drawAccurateWorldMapCanvas(canvas, geo, {
        time,
        reveal,
        activeRegion: getActive(),
        hoveredFeature
      });
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !hasEntered) {
          hasEntered = true;
        }
      }, { threshold: 0.18 });
      obs.observe(canvas);
    } else {
      hasEntered = true;
      reveal = 1;
    }

    const tick = () => {
      if (!document.hidden && visible) {
        if (!isReduced) {
          time += 0.008;
          if (hasEntered && reveal < 1) {
            reveal = Math.min(1, reveal + 0.034);
          }
        }
        draw();
      }
      if (!isReduced) requestAnimationFrame(tick);
    };

    draw();
    if (!isReduced) requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     3. LIVE CANVAS NETWORK VISUAL (Contact Page Left Visual & Final CTA)
     ------------------------------------------------------------------------ */
  function initNetworkCanvas(canvasId, nodeCount = 34) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(360, Math.round(r.width));
      canvas.height = Math.max(240, Math.round(r.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: 18 + Math.random() * (canvas.width - 36),
      y: 18 + Math.random() * (canvas.height - 36),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      primary: i % 5 === 0
    }));

    let visible = true;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.05 });
      obs.observe(canvas);
    }

    const step = () => {
      requestAnimationFrame(step);
      if (document.hidden || !visible) return;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      nodes.forEach((n) => {
        if (!reducedMotion()) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 12 || n.x > W - 12) n.vx *= -1;
          if (n.y < 12 || n.y > H - 12) n.vy *= -1;
        }
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            const isRed = nodes[i].primary || nodes[j].primary;
            const alpha = (1 - d / 130) * (isRed ? 0.52 : 0.16);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = isRed ? `rgba(255,59,71,${alpha})` : `rgba(203,213,225,${alpha})`;
            ctx.lineWidth = isRed ? 1.3 : 0.8;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.primary ? 4.2 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = n.primary ? '#FF3B47' : 'rgba(226,232,240,0.65)';
        ctx.fill();
        if (n.primary) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 10, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,59,71,0.32)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
    };
    step();
  }

  /* ------------------------------------------------------------------------
     4. LIVE CANVAS PHILOSOPHY VISUAL (Noise → Filter → Purposeful Core)
        Scene 02 bespoke animated story
     ------------------------------------------------------------------------ */
  function initPhilosophyCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(480, Math.round(rect.width));
      canvas.height = Math.max(300, Math.round(rect.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 56 }, (_, i) => ({
      offset: i / 56,
      yAmp: (Math.random() - 0.5) * 2.0,
      speed: 0.14 + Math.random() * 0.12,
      size: 2 + Math.random() * 3.2
    }));

    let visible = true;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.05 });
      obs.observe(canvas);
    }

    let t = 0;
    const render = () => {
      requestAnimationFrame(render);
      if (document.hidden || !visible) return;
      const W = canvas.width;
      const H = canvas.height;
      const cy = H * 0.48;
      if (!reducedMotion()) t += 0.016;

      const isLight = document.body && document.body.classList.contains('lp-theme-light');
      ctx.fillStyle = isLight ? '#F8F9FB' : '#0B0B0F';
      ctx.fillRect(0, 0, W, H);

      // Ambient crimson glow on right target core
      const glow = ctx.createRadialGradient(W * 0.78, cy, 8, W * 0.78, cy, W * 0.30);
      glow.addColorStop(0, isLight ? 'rgba(255,59,71,0.22)' : 'rgba(255,59,71,0.42)');
      glow.addColorStop(0.5, isLight ? 'rgba(255,59,71,0.08)' : 'rgba(184,29,36,0.12)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Center optical lens / research filter ring
      const fx = W * 0.46;
      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(230, 57, 70, 0.72)' : 'rgba(255, 77, 88, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(fx, cy, 26, H * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = isLight ? 'rgba(15, 15, 15, 0.14)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(fx, cy, 38, H * 0.39, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Particle streams transitioning from scattered noise → coherent crimson beam
      particles.forEach((p, idx) => {
        const prog = (p.offset + t * p.speed * 0.55) % 1;
        const x = W * 0.05 + prog * (W * 0.73);
        const chaosFactor = prog < 0.45 ? 1 - prog * 1.4 : Math.max(0.03, (1 - prog) * 0.35);
        const y = cy + p.yAmp * H * 0.36 * chaosFactor + Math.sin(t * 2 + idx) * (chaosFactor * 14);
        const filtered = prog > 0.44;
        const keep = idx % 3 === 0 || idx % 4 === 0;

        if (filtered && !keep) {
          ctx.fillStyle = isLight
            ? `rgba(113,113,122,${Math.max(0, 0.22 - (prog - 0.44) * 0.45)})`
            : `rgba(113,113,122,${Math.max(0, 0.25 - (prog - 0.44) * 0.5)})`;
        } else if (filtered) {
          ctx.fillStyle = idx % 2 === 0 ? '#FF3B47' : (isLight ? '#18181B' : '#FFFFFF');
        } else {
          ctx.fillStyle = isLight ? 'rgba(82,82,91,0.36)' : 'rgba(161,161,170,0.52)';
        }

        ctx.beginPath();
        ctx.arc(x, y, filtered && keep ? p.size * 1.2 : p.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      });

      // Right-hand crystalline Opportunity Core
      const cx = W * 0.78;
      const r = Math.min(W, H) * 0.13 + Math.sin(t * 2.2) * 3;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.35);
      ctx.strokeStyle = isLight ? 'rgba(15,15,15,0.22)' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-r * 0.78, -r * 0.78, r * 1.56, r * 1.56);
      ctx.rotate(Math.PI / 4);
      const coreGrad = ctx.createLinearGradient(-r, -r, r, r);
      coreGrad.addColorStop(0, '#FF4D58');
      coreGrad.addColorStop(1, '#B81D24');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(-r * 0.52, -r * 0.52, r * 1.04, r * 1.04);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(-r * 0.52, -r * 0.52, r * 1.04, r * 1.04);
      ctx.restore();

      // Subtle architectural labels
      ctx.font = '700 10.5px "Space Grotesk", sans-serif';
      ctx.fillStyle = isLight ? 'rgba(63,63,70,0.85)' : 'rgba(161,161,170,0.85)';
      ctx.fillText('UNFOCUSED NOISE', W * 0.06, H * 0.14);
      ctx.fillStyle = isLight ? '#E63946' : 'rgba(255,100,110,0.92)';
      ctx.fillText('RESEARCH FILTER', fx - 46, H * 0.10);
      ctx.fillStyle = isLight ? '#0F0F0F' : '#FFFFFF';
      ctx.fillText('OPPORTUNITY', cx - 36, H * 0.14);
    };
    render();
  }

  /* ------------------------------------------------------------------------
     5. LIVE ANIMATED APPOINTMENT SETTING STAGE (Scene 08 + Solutions Page)
        Interactive executive calendar monolith + confirmed meeting bridge
     ------------------------------------------------------------------------ */
  function createAppointmentSVG() {
    const isLight = typeof document !== 'undefined' && document.body && document.body.classList.contains('lp-theme-light');
    const bg = isLight ? '#F7F8FA' : '#0B0B0F';
    const cardA = isLight ? '#FFFFFF' : '#272732';
    const cardB = isLight ? '#F4F4F6' : '#121218';
    const border = isLight ? 'rgba(15,15,15,0.12)' : 'rgba(255,255,255,0.14)';
    const headerBg = isLight ? 'rgba(255,59,71,0.08)' : 'rgba(255,255,255,0.04)';
    const barMuted = isLight ? 'rgba(15,15,15,0.16)' : 'rgba(255,255,255,0.28)';
    const cellBg = isLight ? 'rgba(15,15,15,0.045)' : 'rgba(255,255,255,0.045)';
    const cellBorder = isLight ? 'rgba(15,15,15,0.09)' : 'rgba(255,255,255,0.08)';
    const txtPrimary = isLight ? '#0F0F0F' : '#FFFFFF';
    const txtMuted = isLight ? '#52525B' : '#A1A1AA';
    const bridgeGrey = isLight ? 'rgba(15,15,15,0.22)' : 'rgba(203,213,225,0.45)';
    const statusBg = isLight ? 'rgba(15,15,15,0.04)' : 'rgba(11,11,15,0.72)';
    const avatarBg = isLight ? 'rgba(15,15,15,0.12)' : 'rgba(203,213,225,0.25)';
    const avatarFg = isLight ? 'rgba(15,15,15,0.26)' : 'rgba(203,213,225,0.2)';
    return `
    <svg viewBox="0 0 800 500" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Animated appointment setting visualization showing calendar confirmation and executive meeting connection">
      <defs>
        <radialGradient id="aptGlow" cx="58%" cy="46%" r="50%">
          <stop offset="0%" stop-color="#FF3B47" stop-opacity="${isLight ? '0.16' : '0.34'}"/>
          <stop offset="60%" stop-color="${isLight ? '#FF3B47' : '#3A0E12'}" stop-opacity="${isLight ? '0.05' : '0.16'}"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="aptGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${cardA}" stop-opacity="0.98"/>
          <stop offset="100%" stop-color="${cardB}" stop-opacity="0.98"/>
        </linearGradient>
        <linearGradient id="aptRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FF4D58"/>
          <stop offset="100%" stop-color="#B81D24"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="${bg}"/>
      <rect width="800" height="500" fill="url(#aptGlow)"/>

      <!-- Executive Glass Calendar Monolith -->
      <g transform="translate(88, 86)">
        <rect width="278" height="288" rx="18" fill="url(#aptGlass)" stroke="${border}" stroke-width="1.5"/>
        <rect width="278" height="46" rx="18" fill="${headerBg}"/>
        <rect x="20" y="18" width="90" height="8" rx="4" fill="${barMuted}"/>
        <circle cx="242" cy="22" r="5" fill="#FF3B47" class="anim-live-dot"/>
        <circle cx="222" cy="22" r="5" fill="${barMuted}"/>
        <!-- Calendar Grid -->
        <g transform="translate(22, 68)">
          ${Array.from({ length: 20 }, (_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const active = i === 12;
            return `<rect x="${col * 48}" y="${row * 48}" width="40" height="36" rx="8"
              fill="${active ? 'url(#aptRed)' : cellBg}"
              stroke="${active ? '#FF3B47' : cellBorder}" stroke-width="${active ? 1.5 : 1}"/>
              ${active ? `<path d="M${col * 48 + 12} ${row * 48 + 18} l5 5 l11 -11" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`;
          }).join('')}
        </g>
        <text x="24" y="272" fill="${txtMuted}" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="600" letter-spacing="1.6">CONFIRMED SCHEDULE</text>
      </g>

      <!-- Animated Fiber Bridge connecting Calendar to Executive Meeting -->
      <path d="M366 230 C 425 230, 425 185, 474 185" fill="none" stroke="#FF3B47" stroke-width="2.6" class="anim-svg-flow-fast"/>
      <path d="M366 246 C 425 246, 425 280, 474 280" fill="none" stroke="${bridgeGrey}" stroke-width="1.6" class="anim-svg-flow-rev"/>

      <!-- Executive Meeting Portal -->
      <g transform="translate(474, 98)">
        <rect width="248" height="260" rx="20" fill="url(#aptGlass)" stroke="rgba(255,59,71,0.42)" stroke-width="1.6"/>
        <text x="22" y="34" fill="${txtPrimary}" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="700" letter-spacing="1.2">EXECUTIVE MEETING</text>
        <rect x="200" y="18" width="32" height="18" rx="9" fill="#FF3B47"/>
        <circle cx="216" cy="27" r="3" fill="#FFFFFF" class="anim-live-dot"/>

        <!-- Two Connected Executive Profile Frames -->
        <g transform="translate(20, 56)">
          <rect width="98" height="122" rx="12" fill="${cellBg}" stroke="${border}"/>
          <circle cx="49" cy="44" r="18" fill="${avatarBg}" stroke="${barMuted}"/>
          <path d="M22 96 C22 72, 76 72, 76 96" fill="${avatarFg}"/>
          <rect x="22" y="104" width="54" height="6" rx="3" fill="${barMuted}"/>
        </g>
        <g transform="translate(130, 56)">
          <rect width="98" height="122" rx="12" fill="rgba(255,59,71,0.08)" stroke="rgba(255,59,71,0.42)"/>
          <circle cx="49" cy="44" r="18" fill="rgba(255,59,71,0.22)" stroke="#FF3B47"/>
          <path d="M22 96 C22 72, 76 72, 76 96" fill="rgba(255,59,71,0.24)"/>
          <rect x="22" y="104" width="54" height="6" rx="3" fill="#FF3B47"/>
        </g>

        <!-- Meeting Context Status Bar -->
        <rect x="20" y="196" width="208" height="44" rx="10" fill="${statusBg}" stroke="${cellBorder}"/>
        <circle cx="38" cy="218" r="7" fill="#10B981"/>
        <path d="M34.5 218 l2.5 2.5 l4.5 -4.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="56" y="210" width="122" height="6" rx="3" fill="${isLight ? 'rgba(15,15,15,0.68)' : 'rgba(255,255,255,0.72)'}"/>
        <rect x="56" y="222" width="82" height="5" rx="2.5" fill="${barMuted}"/>
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     6. TECHNOLOGY SERVICE ANIMATED SVG VISUALS (10 Distinct Stories)
     ------------------------------------------------------------------------ */
  function getTechVisualSVG(type) {
    const common = {
      red: '#FF3B47',
      ice: '#CBD5E1',
      card: 'rgba(255,255,255,0.06)',
      stroke: 'rgba(255,255,255,0.16)'
    };
    const map = {
      web: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="34" y="26" width="220" height="142" rx="12" fill="#13131A" stroke="${common.stroke}" stroke-width="1.5"/>
        <rect x="34" y="26" width="220" height="24" rx="12" fill="rgba(255,255,255,0.04)"/>
        <circle cx="50" cy="38" r="3" fill="#FF3B47"/><circle cx="62" cy="38" r="3" fill="#71717A"/><circle cx="74" cy="38" r="3" fill="#71717A"/>
        <rect x="50" y="64" width="108" height="44" rx="6" fill="rgba(255,59,71,0.18)" stroke="#FF3B47" stroke-width="1"/>
        <rect x="168" y="64" width="70" height="18" rx="4" fill="${common.card}"/><rect x="168" y="90" width="70" height="18" rx="4" fill="${common.card}"/>
        <rect x="50" y="120" width="188" height="32" rx="6" fill="${common.card}"/>
        <rect x="272" y="56" width="58" height="112" rx="10" fill="#15151D" stroke="#FF3B47" stroke-width="1.4" class="anim-float"/>
        <rect x="282" y="72" width="38" height="32" rx="5" fill="rgba(255,59,71,0.22)"/>
        <rect x="282" y="112" width="38" height="8" rx="3" fill="${common.card}"/>
        <rect x="282" y="128" width="26" height="8" rx="3" fill="${common.card}"/>
      </svg>`,
      webapp: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="42" y="24" width="276" height="152" rx="12" fill="#121218" stroke="${common.stroke}" stroke-width="1.5"/>
        <rect x="42" y="24" width="60" height="152" rx="12" fill="rgba(255,255,255,0.03)"/>
        <rect x="54" y="48" width="36" height="8" rx="3" fill="#FF3B47"/>
        <rect x="54" y="68" width="36" height="8" rx="3" fill="${common.card}"/>
        <rect x="54" y="88" width="36" height="8" rx="3" fill="${common.card}"/>
        <rect x="116" y="44" width="90" height="50" rx="8" fill="rgba(255,59,71,0.12)" stroke="rgba(255,59,71,0.4)"/>
        <rect x="216" y="44" width="88" height="50" rx="8" fill="${common.card}"/>
        <path d="M120 148 L156 122 L192 134 L236 106 L292 118" stroke="#FF3B47" stroke-width="2.4" stroke-linecap="round" class="anim-svg-flow"/>
      </svg>`,
      mobile: `<svg viewBox="0 0 360 200" fill="none">
        <g class="anim-float">
          <rect x="88" y="34" width="76" height="136" rx="14" fill="#14141C" stroke="${common.stroke}" stroke-width="1.5"/>
          <rect x="100" y="56" width="52" height="42" rx="6" fill="rgba(255,59,71,0.2)"/>
          <rect x="100" y="108" width="52" height="8" rx="3" fill="${common.card}"/>
          <rect x="100" y="124" width="38" height="8" rx="3" fill="${common.card}"/>
        </g>
        <g class="anim-float-delayed">
          <rect x="188" y="20" width="86" height="156" rx="16" fill="#171720" stroke="#FF3B47" stroke-width="1.6"/>
          <rect x="200" y="42" width="62" height="56" rx="8" fill="rgba(255,59,71,0.18)"/>
          <circle cx="231" cy="70" r="12" fill="#FF3B47"/>
          <rect x="200" y="110" width="62" height="10" rx="3" fill="rgba(255,255,255,0.2)"/>
          <rect x="200" y="128" width="46" height="8" rx="3" fill="${common.card}"/>
        </g>
        <path d="M164 100 H188" stroke="#FF4D58" stroke-width="2" class="anim-svg-flow-fast"/>
      </svg>`,
      portal: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="64" y="34" width="232" height="132" rx="14" fill="#13131A" stroke="${common.stroke}" stroke-width="1.5"/>
        <circle cx="180" cy="78" r="22" fill="rgba(255,59,71,0.16)" stroke="#FF3B47" stroke-width="1.6"/>
        <rect x="172" y="72" width="16" height="14" rx="3" fill="#FF3B47"/>
        <path d="M175 72 V68 a5 5 0 0 1 10 0 V72" stroke="#FFFFFF" stroke-width="1.8"/>
        <rect x="108" y="116" width="144" height="10" rx="4" fill="rgba(255,255,255,0.14)"/>
        <rect x="134" y="136" width="92" height="14" rx="7" fill="#FF3B47"/>
      </svg>`,
      dashboard: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="46" y="28" width="268" height="144" rx="12" fill="#121218" stroke="${common.stroke}" stroke-width="1.5"/>
        <rect x="68" y="118" width="24" height="36" rx="4" fill="rgba(255,255,255,0.14)"/>
        <rect x="106" y="96" width="24" height="58" rx="4" fill="rgba(255,59,71,0.55)"/>
        <rect x="144" y="78" width="24" height="76" rx="4" fill="rgba(255,255,255,0.18)"/>
        <rect x="182" y="56" width="24" height="98" rx="4" fill="#FF3B47"/>
        <rect x="220" y="88" width="24" height="66" rx="4" fill="rgba(96,165,250,0.45)"/>
        <rect x="258" y="64" width="24" height="90" rx="4" fill="#FF4D58"/>
        <path d="M68 92 L144 68 L220 74 L286 44" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="6 4" class="anim-svg-flow"/>
      </svg>`,
      ai: `<svg viewBox="0 0 360 200" fill="none">
        <circle cx="180" cy="100" r="36" fill="rgba(255,59,71,0.18)" stroke="#FF3B47" stroke-width="2"/>
        <circle cx="180" cy="100" r="16" fill="#FF3B47" class="anim-live-dot"/>
        <rect x="52" y="42" width="52" height="30" rx="6" fill="#171720" stroke="${common.stroke}"/>
        <rect x="52" y="128" width="52" height="30" rx="6" fill="#171720" stroke="${common.stroke}"/>
        <rect x="256" y="42" width="52" height="30" rx="6" fill="#171720" stroke="${common.stroke}"/>
        <rect x="256" y="128" width="52" height="30" rx="6" fill="#171720" stroke="${common.stroke}"/>
        <path d="M104 57 C138 57, 138 100, 144 100" stroke="#FF4D58" stroke-width="1.8" class="anim-svg-flow-fast"/>
        <path d="M104 143 C138 143, 138 100, 144 100" stroke="#CBD5E1" stroke-width="1.5" class="anim-svg-flow"/>
        <path d="M216 100 C236 100, 236 57, 256 57" stroke="#FF4D58" stroke-width="1.8" class="anim-svg-flow-fast"/>
        <path d="M216 100 C236 100, 236 143, 256 143" stroke="#CBD5E1" stroke-width="1.5" class="anim-svg-flow"/>
      </svg>`,
      automation: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="36" y="76" width="66" height="48" rx="10" fill="#15151D" stroke="${common.stroke}"/>
        <rect x="147" y="64" width="66" height="72" rx="12" fill="rgba(255,59,71,0.16)" stroke="#FF3B47" stroke-width="1.8"/>
        <rect x="258" y="76" width="66" height="48" rx="10" fill="#15151D" stroke="#34D399"/>
        <path d="M102 100 H147" stroke="#FF4D58" stroke-width="2.2" class="anim-svg-flow-fast"/>
        <path d="M213 100 H258" stroke="#34D399" stroke-width="2.2" class="anim-svg-flow-fast"/>
        <circle cx="180" cy="100" r="14" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="6 4"/>
      </svg>`,
      software: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="66" y="34" width="228" height="132" rx="12" fill="#13131A" stroke="${common.stroke}" stroke-width="1.5"/>
        <rect x="88" y="56" width="76" height="8" rx="4" fill="#FF3B47"/>
        <rect x="174" y="56" width="94" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
        <rect x="104" y="78" width="128" height="8" rx="4" fill="rgba(96,165,250,0.45)"/>
        <rect x="104" y="100" width="92" height="8" rx="4" fill="${common.card}"/>
        <rect x="104" y="122" width="144" height="8" rx="4" fill="rgba(255,59,71,0.42)"/>
      </svg>`,
      api: `<svg viewBox="0 0 360 200" fill="none">
        <rect x="38" y="60" width="84" height="80" rx="12" fill="#14141C" stroke="${common.stroke}"/>
        <rect x="238" y="60" width="84" height="80" rx="12" fill="#14141C" stroke="${common.stroke}"/>
        <circle cx="180" cy="100" r="22" fill="#FF3B47"/>
        <path d="M122 86 H158" stroke="#FFFFFF" stroke-width="2" class="anim-svg-flow-fast"/>
        <path d="M202 86 H238" stroke="#FFFFFF" stroke-width="2" class="anim-svg-flow-fast"/>
        <path d="M158 114 H122" stroke="#FF4D58" stroke-width="2" class="anim-svg-flow-rev"/>
        <path d="M238 114 H202" stroke="#FF4D58" stroke-width="2" class="anim-svg-flow-rev"/>
      </svg>`,
      optimize: `<svg viewBox="0 0 360 200" fill="none">
        <circle cx="180" cy="126" r="68" stroke="rgba(255,255,255,0.14)" stroke-width="10" stroke-dasharray="214 214" transform="rotate(180 180 126)"/>
        <circle cx="180" cy="126" r="68" stroke="#FF3B47" stroke-width="10" stroke-dasharray="165 260" stroke-linecap="round" transform="rotate(180 180 126)"/>
        <line x1="180" y1="126" x2="226" y2="82" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <circle cx="180" cy="126" r="8" fill="#FF3B47"/>
      </svg>`
    };
    return map[type] || map.ai;
  }

  /* ------------------------------------------------------------------------
     7. ILLUSTRATIVE F1-STYLE TRACKER CHART (SVG animated path)
     ------------------------------------------------------------------------ */
  function initTrackerBars() {
    document.querySelectorAll('[data-tracker-bar]').forEach((bar) => {
      const target = bar.dataset.trackerBar || '60%';
      setTimeout(() => { bar.style.height = target; }, 220);
    });
    document.querySelectorAll('[data-meter-width]').forEach((m) => {
      const w = m.dataset.meterWidth || '60%';
      setTimeout(() => { m.style.width = w; }, 260);
    });
  }

  window.LEADPLAY_VIZ = {
    initHeroGlobe,
    initWorldMap,
    initNetworkCanvas,
    initPhilosophyCanvas,
    createAppointmentSVG,
    getTechVisualSVG,
    initTrackerBars
  };
})();
