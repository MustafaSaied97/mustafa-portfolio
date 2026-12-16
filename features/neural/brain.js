import * as THREE from 'three';

const canvas = document.querySelector('#neural-brain');
const host = canvas.closest('.scene');
const film = document.querySelector('.film-scroll');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const scene = new THREE.Scene(),
    brain = new THREE.Group();
  scene.add(brain);
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 40);
  camera.position.set(0, 0.05, 6.6);
  scene.add(new THREE.AmbientLight(0x80976a, 0.7));
  const key = new THREE.DirectionalLight(0xe9ffd0, 2.5);
  key.position.set(-2, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xb5f36c, 3);
  rim.position.set(3, 0, -3);
  scene.add(rim);
  let seed = 197;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const dotCanvas = document.createElement('canvas');
  dotCanvas.width = dotCanvas.height = 64;
  const ctx = dotCanvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(0.16, '#f1ffdc');
  gradient.addColorStop(0.35, '#b6f36c90');
  gradient.addColorStop(1, '#8cdb5300');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const dot = new THREE.CanvasTexture(dotCanvas);
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { MeshBVH, acceleratedRaycast } = await import('three-mesh-bvh');
  const model = await new GLTFLoader().loadAsync(
    new URL('assets/models/brain-geometry-v2.glb', document.baseURI).href,
  );
  const normalMap = await new THREE.TextureLoader()
    .loadAsync(new URL('assets/models/brain-normal.jpg', document.baseURI).href)
    .catch((error) => {
      console.warn(
        'Brain texture unavailable; rendering geometry without it.',
        error,
      );
      return null;
    });
  if (normalMap) normalMap.flipY = false;
  model.scene.updateMatrixWorld(true);
  const meshes = [];
  model.scene.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  const bounds = new THREE.Box3().setFromObject(model.scene);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const scale = 3.3 / Math.max(size.x, size.y, size.z);
  const surfaces = [];
  for (const source of meshes) {
    const geometry = source.geometry.clone().applyMatrix4(source.matrixWorld);
    geometry.translate(-center.x, -center.y, -center.z);
    geometry.scale(scale, scale, scale);
    geometry.computeVertexNormals();
    geometry.boundsTree = new MeshBVH(geometry);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x466b36,
      normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      emissive: 0x233d13,
      emissiveIntensity: 0.25,
      roughness: 0.56,
      metalness: 0.05,
      clearcoat: 0.12,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.raycast = acceleratedRaycast;
    brain.add(mesh);
    surfaces.push(mesh);
    // A grazing-angle glow follows the actual cortical folds and silhouette.
    const glow = new THREE.ShaderMaterial({
      uniforms: { glowColor: { value: new THREE.Color(0xb6f36c) } },
      vertexShader: `varying vec3 vNormal; varying vec3 vView;
        void main(){vec4 p=modelViewMatrix*vec4(position,1.0);vNormal=normalize(normalMatrix*normal);vView=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`,
      fragmentShader: `uniform vec3 glowColor;varying vec3 vNormal;varying vec3 vView;
        void main(){float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.7);gl_FragColor=vec4(glowColor, rim*.48);}`,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
    });
    brain.add(new THREE.Mesh(geometry, glow));
  }
  const box = new THREE.Box3().setFromObject(brain);
  const ray = new THREE.Raycaster();
  const direction = new THREE.Vector3(1, 0.137, 0.271).normalize();
  function inside(point) {
    ray.set(point, direction);
    const hits = ray.intersectObjects(surfaces, false);
    let count = 0,
      last = -1;
    for (const hit of hits) {
      if (hit.distance - last > 0.0001) {
        count++;
        last = hit.distance;
      }
    }
    return count % 2 === 1;
  }
  const neurons = [];
  for (let attempt = 0; attempt < 15000 && neurons.length < 180; attempt++) {
    const point = new THREE.Vector3(
      THREE.MathUtils.lerp(box.min.x, box.max.x, random()),
      THREE.MathUtils.lerp(box.min.y * 0.45, box.max.y * 0.88, random()),
      THREE.MathUtils.lerp(box.min.z * 0.9, box.max.z * 0.9, random()),
    );
    if (inside(point)) neurons.push(point);
  }
  const routes = [],
    links = [];
  for (let i = 0; i < neurons.length; i++) {
    const entry = neurons[i];
    const neighbors = neurons
      .map((point, j) => ({ point, j, d: entry.distanceToSquared(point) }))
      .filter((n) => n.j > i && n.d < 0.45)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const { point: exit } of neighbors) {
      const samples = Array.from({ length: 25 }, (_, j) =>
        entry.clone().lerp(exit, j / 24),
      );
      if (samples.every(inside)) {
        links.push(...entry.toArray(), ...exit.toArray());
        if (routes.length < 90)
          routes.push({
            samples,
            speed: 0.07 + random() * 0.08,
            offset: random(),
          });
      }
    }
  }
  if (!routes.length) throw new Error('No contained neural routes');
  brain.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        'position',
        new THREE.Float32BufferAttribute(links, 3),
      ),
      new THREE.LineBasicMaterial({
        color: 0x9ee65e,
        transparent: true,
        opacity: 0.1,
        depthTest: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  );
  brain.add(
    new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(neurons),
      new THREE.PointsMaterial({
        map: dot,
        color: 0xd0ff9c,
        size: 0.035,
        transparent: true,
        opacity: 0.6,
        depthTest: false,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  );
  const pulseCount = 36,
    trailLength = 7,
    positions = new Float32Array(pulseCount * trailLength * 3),
    colors = new Float32Array(positions.length);
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pulseGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  brain.add(
    new THREE.Points(
      pulseGeo,
      new THREE.PointsMaterial({
        map: dot,
        size: 0.065,
        depthTest: false,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    ),
  );
  const point = new THREE.Vector3(),
    pointer = { x: 0, y: 0 },
    eased = { x: 0, y: 0 };
  const controller = new AbortController(),
    { signal } = controller;
  host.addEventListener(
    'pointermove',
    (event) => {
      const r = host.getBoundingClientRect();
      pointer.x = (event.clientX - r.left) / r.width - 0.5;
      pointer.y = (event.clientY - r.top) / r.height - 0.5;
    },
    { passive: true, signal },
  );
  host.addEventListener(
    'pointerleave',
    () => {
      pointer.x = pointer.y = 0;
    },
    { signal },
  );
  host.addEventListener(
    'keydown',
    (event) => {
      if (event.key.startsWith('Arrow')) {
        event.preventDefault();
        pointer.x +=
          event.key === 'ArrowLeft'
            ? -0.2
            : event.key === 'ArrowRight'
              ? 0.2
              : 0;
        pointer.y +=
          event.key === 'ArrowUp'
            ? -0.15
            : event.key === 'ArrowDown'
              ? 0.15
              : 0;
        pointer.x = clamp(pointer.x, -0.9, 0.9);
        pointer.y = clamp(pointer.y, -0.6, 0.6);
      }
    },
    { signal },
  );
  function resize() {
    const width = host.clientWidth,
      height = host.clientHeight;
    camera.aspect = width / Math.max(height, 1);
    camera.position.z = width < 600 ? 6.3 : 6.6;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  let visible = true;
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  });
  observer.observe(host);
  let frame = 0,
    previous = 0,
    clock = 0,
    rotationProgress = 0;
  function draw(time) {
    frame = requestAnimationFrame(draw);
    if (document.hidden || !visible || time - previous < 32) return;
    const enabled =
      !reduced.matches &&
      !document.documentElement.classList.contains('motion-off');
    const delta = Math.min(0.06, (time - previous) / 1000);
    previous = time;
    if (enabled) clock += delta;
    const rect = film.getBoundingClientRect(),
      progress = clamp(
        -rect.top / Math.max(1, film.offsetHeight - innerHeight),
      );
    eased.x += (pointer.x - eased.x) * 0.06;
    eased.y += (pointer.y - eased.y) * 0.06;
    rotationProgress += (progress - rotationProgress) * 0.08;
    brain.rotation.set(
      enabled ? 0.12 + eased.y * 0.1 : 0.12,
      enabled ? -1.05 + rotationProgress * Math.PI * 2 + eased.x * 0.15 : -1.05,
      -0.04,
    );

    for (let i = 0; i < pulseCount; i++) {
      const route = routes[i % routes.length];
      for (let tail = 0; tail < trailLength; tail++) {
        const t =
          (((clock * route.speed +
            route.offset +
            Math.floor(i / routes.length) / 3 -
            tail * 0.0035) %
            1) +
            1) %
          1;
        const position = t * (route.samples.length - 1),
          segment = Math.floor(position);
        point
          .copy(route.samples[segment])
          .lerp(
            route.samples[Math.min(segment + 1, route.samples.length - 1)],
            position - segment,
          );
        const index = (i * trailLength + tail) * 3;
        positions[index] = point.x;
        positions[index + 1] = point.y;
        positions[index + 2] = point.z;
        const brightness = (1 - tail / trailLength) ** 2;
        colors[index] = brightness * 0.76;
        colors[index + 1] = brightness;
        colors[index + 2] = brightness * 0.42;
      }
    }
    pulseGeo.attributes.position.needsUpdate = true;
    pulseGeo.attributes.color.needsUpdate = true;
    renderer.render(scene, camera);
  }
  document.documentElement.classList.add('neural-ready');
  draw(32);
  const dispose = () => {
    cancelAnimationFrame(frame);
    controller.abort();
    resizeObserver.disconnect();
    observer.disconnect();
    const geometries = new Set(),
      materials = new Set();
    scene.traverse((object) => {
      if (object.geometry) geometries.add(object.geometry);
      if (object.material)
        (Array.isArray(object.material)
          ? object.material
          : [object.material]
        ).forEach((material) => materials.add(material));
    });
    geometries.forEach((item) => item.dispose());
    materials.forEach((item) => item.dispose());
    normalMap?.dispose();
    dot.dispose();
    renderer.dispose();
  };
  addEventListener('pagehide', dispose, { once: true });
  canvas.dataset.modelLoaded = 'true';
  canvas.addEventListener(
    'webglcontextlost',
    (event) => {
      event.preventDefault();
      document.documentElement.classList.remove('neural-ready');
    },
    { signal },
  );
} catch (error) {
  console.error('Brain scene could not initialize:', error);
  renderer?.dispose();
  document.documentElement.classList.remove('neural-ready');
}
