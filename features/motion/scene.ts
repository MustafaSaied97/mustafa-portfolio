import * as THREE from 'three';
import type { Dispose, MotionState } from './types';
export function createScene(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
  state: MotionState,
): Dispose {
  const controller = new AbortController();
  const { signal } = controller;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setClearColor(0x0b1430, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b1430, 0.026);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 70);
  camera.position.set(0, 0, 10);
  scene.add(new THREE.AmbientLight(0x99b9ff, 1.8));
  const key = new THREE.DirectionalLight(0xffdeb1, 5);
  key.position.set(-3, 5, 7);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x658dff, 3.2);
  fill.position.set(5, -1, 4);
  scene.add(fill);
  const rim = new THREE.PointLight(0xe9b85f, 45, 22);
  rim.position.set(3, 4, -2);
  scene.add(rim);
  let seed = 42;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function paintTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');
    ctx.fillStyle = '#a98045';
    ctx.fillRect(0, 0, c.width, c.height);
    const colors = [
      '#c9a052',
      '#e4c17c',
      '#846d41',
      '#d6ad64',
      '#315b8c',
      '#567eab',
      '#b59254',
      '#e1b66b',
    ];
    for (let i = 0; i < 11000; i++) {
      const x = rand() * 1024,
        y = rand() * 512;
      ctx.globalAlpha = 0.1 + rand() * 0.42;
      ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.16 + rand() * 0.32);
      ctx.fillRect(0, 0, 12 + rand() * 65, 0.8 + rand() * 3.2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 1);
    return texture;
  }
  const texture = paintTexture();
  const sculpture = new THREE.Group();
  scene.add(sculpture);
  const knotGeometry = new THREE.TorusKnotGeometry(1.18, 0.34, 220, 28, 2, 3);
  const material = new THREE.MeshPhysicalMaterial({
    map: texture,
    color: 0xffe6a3,
    metalness: 0.5,
    roughness: 0.39,
    clearcoat: 0.35,
    clearcoatRoughness: 0.4,
    bumpMap: texture,
    bumpScale: 0.055,
  });
  const knot = new THREE.Mesh(knotGeometry, material);
  knot.rotation.set(0.28, -0.15, -0.42);
  sculpture.add(knot);
  const blueMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x466baf,
    metalness: 0.35,
    roughness: 0.38,
    clearcoat: 0.4,
  });
  const blueRibbon = new THREE.Mesh(
    new THREE.TorusGeometry(1.78, 0.075, 12, 160),
    blueMaterial,
  );
  blueRibbon.rotation.set(1.13, 0.27, -0.4);
  sculpture.add(blueRibbon);
  const goldenRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.009, 6, 160),
    new THREE.MeshBasicMaterial({
      color: 0xb99451,
      transparent: true,
      opacity: 0.52,
    }),
  );
  goldenRing.rotation.set(0.6, -0.5, 0.2);
  sculpture.add(goldenRing);
  const goldRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.25, 0.006, 6, 160),
    new THREE.MeshBasicMaterial({
      color: 0x668bb7,
      transparent: true,
      opacity: 0.35,
    }),
  );
  goldRing2.rotation.set(1.1, 0.4, -0.35);
  sculpture.add(goldRing2);
  // Hand-painted marks arranged along a three-dimensional vortex.
  const sky = new THREE.Group();
  scene.add(sky);
  const count = innerWidth < 600 ? 850 : 1800;
  const marks = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    }),
    count,
  );
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const colors = [
    0x42659a, 0x355a94, 0x547aaa, 0x7392b0, 0xb99552, 0xd4ae5b, 0x284974,
  ];
  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2,
      r = 0.7 + Math.pow(rand(), 0.65) * 8;
    const x = 2.4 + Math.cos(angle) * r * 1.5,
      y = 0.4 + Math.sin(angle) * r * 0.78;
    dummy.position.set(x, y, -4.2 + rand() * 1.4);
    dummy.rotation.set(
      0,
      0,
      Math.atan2(Math.cos(angle) * 0.78, -Math.sin(angle) * 1.5) +
        Math.sin(r * 2.1) * 0.3,
    );
    dummy.scale.set(0.035 + rand() * 0.026, 0.08 + rand() * 0.23, 1);
    dummy.updateMatrix();
    marks.setMatrixAt(i, dummy.matrix);
    color.setHex(colors[Math.floor(rand() * colors.length)]);
    marks.setColorAt(i, color);
  }
  sky.add(marks);
  const starsGeometry = new THREE.BufferGeometry();
  const starsPositions = [];
  for (let i = 0; i < 140; i++) {
    starsPositions.push(
      (rand() - 0.5) * 28,
      (rand() - 0.5) * 14,
      -5 - rand() * 6,
    );
  }
  starsGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starsPositions, 3),
  );
  const stars = new THREE.Points(
    starsGeometry,
    new THREE.PointsMaterial({
      color: 0xe8d19a,
      size: 0.025,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  scene.add(stars);
  const starGroup = new THREE.Group();
  scene.add(starGroup);
  [
    [4.8, 2.8, 0.2],
    [-5, 1.8, 0.12],
    [1.2, -2.4, 0.09],
  ].forEach(([x, y, r]) => {
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(r, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0xe5bd6c }),
    );
    glow.position.set(x, y, -3);
    starGroup.add(glow);
    for (let j = 0; j < 3; j++) {
      const circle = new THREE.Mesh(
        new THREE.TorusGeometry(r * 1.7 + j * 0.065, 0.008, 4, 50),
        new THREE.MeshBasicMaterial({
          color: j === 0 ? 0xbda464 : 0x527caa,
          transparent: true,
          opacity: 0.5 - j * 0.12,
        }),
      );
      circle.position.copy(glow.position);
      starGroup.add(circle);
    }
  });
  // Layered architecture model: real depth, edges, and independent planes.
  const architecture = new THREE.Group();
  scene.add(architecture);
  function panelTexture(title: string, index: number) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const g = c.getContext('2d');
    if (!g) throw new Error('Canvas unavailable');
    g.fillStyle = ['#283d68', '#1f3155', '#182944', '#24385c'][index % 4];
    g.fillRect(0, 0, 512, 320);
    g.strokeStyle = '#6682ac';
    g.lineWidth = 2;
    g.strokeRect(18, 18, 476, 284);
    g.font = '14px monospace';
    g.fillStyle = '#a0b3d0';
    g.fillText('MS / A CONSIDERED SYSTEM', 40, 55);
    g.font = '34px sans-serif';
    g.fillStyle = '#e1c590';
    g.fillText(title, 40, 120);
    g.strokeStyle = '#617796';
    for (let n = 0; n < 3; n++) {
      g.strokeRect(40 + n * 145, 158, 125, 90);
      g.fillStyle = '#9e8b60';
      g.fillRect(52 + n * 145, 176, 70, 5);
      g.fillStyle = '#607b9e';
      g.fillRect(52 + n * 145, 193, 95, 3);
      g.fillRect(52 + n * 145, 207, 65, 3);
    }
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  }
  const layers: THREE.Mesh[] = [];
  ['Experience', 'Components', 'State & data', 'Architecture'].forEach(
    (name, i) => {
      const geo = new THREE.BoxGeometry(2.8, 1.75, 0.06);
      const mat = new THREE.MeshStandardMaterial({
        map: panelTexture(name, i),
        roughness: 0.65,
        metalness: 0.15,
      });
      const panel = new THREE.Mesh(geo, mat);
      panel.position.set((i - 1.5) * 0.19, (i - 1.5) * 0.16, -i * 0.55);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({
          color: 0xbca66d,
          transparent: true,
          opacity: 0.65,
        }),
      );
      panel.add(edges);
      architecture.add(panel);
      layers.push(panel);
    },
  );
  const pointer = { x: 0, y: 0 };
  stage.addEventListener(
    'pointermove',
    (e) => {
      if (!state.motion) return;
      const r = stage.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    },
    { passive: true, signal },
  );
  stage.addEventListener(
    'pointerleave',
    () => {
      pointer.x = 0;
      pointer.y = 0;
    },
    { signal },
  );
  let mobile = false;
  function resize() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    mobile = w <= 600;
    camera.aspect = w / h;
    camera.fov = mobile ? 44 : 42;
    camera.position.z = mobile ? 10.5 : 10;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  const smooth = (x: number) => {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  };
  let px = 0,
    py = 0,
    last = 0;
  let hadMotion = state.motion;
  let frame = 0;
  function draw(time: number) {
    frame = requestAnimationFrame(draw);
    if (document.hidden || (!state.inView && state.motion) || time - last < 30)
      return;
    if (!state.motion && !hadMotion) return;
    hadMotion = state.motion;
    last = time;
    const p = state.progress;
    px += (pointer.x - px) * 0.05;
    py += (pointer.y - py) * 0.05;
    const transition = smooth((p - 0.57) / 0.18);
    const move1 = smooth((p - 0.2) / 0.133),
      move2 = smooth((p - 0.555) / 0.112);
    const x = mobile
      ? 0
      : (camera.aspect < 1.2 ? 1.65 : 2.35) * (1 - 2 * move1 + 2 * move2);
    const y = mobile ? -2.15 : 0.05;
    sculpture.position.set(x + px * 0.14, y - py * 0.12, 0);
    sculpture.rotation.set(
      0.12 + py * 0.11,
      p * Math.PI * 2.1 + px * 0.2,
      time * 0.000025 - 0.2,
    );
    const scale =
      (mobile ? 0.61 : camera.aspect < 1.2 ? 0.82 : 1) *
      (1 - transition * 0.98);
    sculpture.scale.setScalar(Math.max(0.015, scale));
    sculpture.visible = transition < 0.995;
    knot.rotation.y = p * 1.7;
    blueRibbon.rotation.z = 0.5 + p * 1.8;
    architecture.visible = transition > 0.01;
    architecture.position.set(
      mobile ? 0 : camera.aspect < 1.2 ? 1.65 : 2.3,
      mobile ? -2.05 : 0,
      -0.1,
    );
    architecture.scale.setScalar((mobile ? 0.67 : 1) * transition);
    architecture.rotation.set(
      -0.18 + py * 0.08,
      -0.38 + px * 0.16 + Math.sin(time * 0.00012) * 0.04,
      -0.08,
    );
    layers.forEach((panel, i) => {
      panel.position.z = -i * (0.55 + smooth((p - 0.72) / 0.27) * 0.3);
      panel.position.y = (i - 1.5) * 0.16 + Math.sin(time * 0.0004 + i) * 0.015;
    });
    sky.rotation.z = -p * 0.34 + time * 0.000003;
    sky.position.x = -p * 0.8;
    stars.rotation.z = time * 0.000003;
    starGroup.rotation.z = -p * 0.15;
    renderer.render(scene, camera);
  }
  renderer.render(scene, camera);
  document.documentElement.classList.add('webgl-ready');
  frame = requestAnimationFrame(draw);
  canvas.addEventListener(
    'webglcontextlost',
    (event) => {
      event.preventDefault();
      document.documentElement.classList.remove('webgl-ready');
    },
    { signal },
  );
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    observer.disconnect();
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    scene.traverse((object) => {
      if (
        object instanceof THREE.Mesh ||
        object instanceof THREE.Points ||
        object instanceof THREE.LineSegments
      ) {
        geometries.add(object.geometry);
        const list = Array.isArray(object.material)
          ? object.material
          : [object.material];
        list.forEach((material) => {
          materials.add(material);
          for (const value of Object.values(material)) {
            if (value instanceof THREE.Texture) textures.add(value);
          }
        });
      }
    });
    geometries.forEach((item) => item.dispose());
    textures.forEach((item) => item.dispose());
    materials.forEach((item) => item.dispose());
    marks.dispose();
    renderer.dispose();
    document.documentElement.classList.remove('webgl-ready');
  };
}
