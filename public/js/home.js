// home.js — Hero 3D scene with rotating assembled PC

(function() {
  const container = document.getElementById('heroCanvas');
  if (!container) return;

  const w = container.clientWidth;
  const h = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
  camera.position.set(6, 4, 8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // Lighting
  scene.add(new THREE.AmbientLight(0x8899bb, 0.5));
  const mainLight = new THREE.DirectionalLight(0xffffff, 0.9);
  mainLight.position.set(5, 6, 3);
  scene.add(mainLight);

  const cyanLight = new THREE.PointLight(0x06b6d4, 0.6, 20);
  cyanLight.position.set(-5, 3, 5);
  scene.add(cyanLight);

  const purpleLight = new THREE.PointLight(0xa855f7, 0.4, 20);
  purpleLight.position.set(5, -2, -5);
  scene.add(purpleLight);

  // Build a desktop setup scene
  const setupGroup = new THREE.Group();

  // System unit
  const pc = createComponentModel('system-unit');
  pc.scale.setScalar(0.5);
  pc.position.set(3, 0.7, 0);
  setupGroup.add(pc);

  // Monitor
  const monitor = createComponentModel('monitor');
  monitor.scale.setScalar(0.6);
  monitor.position.set(0, 1.2, -0.5);
  setupGroup.add(monitor);

  // Keyboard
  const keyboard = createComponentModel('keyboard');
  keyboard.scale.setScalar(0.5);
  keyboard.position.set(0, 0, 1.0);
  setupGroup.add(keyboard);

  // Mouse
  const mouse = createComponentModel('mouse');
  mouse.scale.setScalar(0.6);
  mouse.position.set(1.8, 0.05, 1.0);
  setupGroup.add(mouse);

  // Desk surface
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.08, 4),
    new THREE.MeshPhongMaterial({ color: 0x2a2a35, specular: 0x333344 })
  );
  desk.position.y = -0.04;
  setupGroup.add(desk);

  // Desk legs
  const legGeo = new THREE.BoxGeometry(0.1, 1.5, 0.1);
  const legMat = new THREE.MeshPhongMaterial({ color: 0x444455 });
  [[-3.8, -0.78, -1.8], [3.8, -0.78, -1.8], [-3.8, -0.78, 1.8], [3.8, -0.78, 1.8]].forEach(p => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(...p);
    setupGroup.add(leg);
  });

  setupGroup.position.y = -0.5;
  scene.add(setupGroup);

  // Floating internal components around
  const floaters = [];
  const floatComponents = ['cpu', 'ram', 'gpu', 'motherboard', 'storage', 'psu'];
  floatComponents.forEach((id, i) => {
    const comp = createComponentModel(id);
    const angle = (i / floatComponents.length) * Math.PI * 2;
    const radius = 4.5;
    comp.position.set(
      Math.cos(angle) * radius,
      2 + Math.sin(i * 1.3) * 1.5,
      Math.sin(angle) * radius
    );
    // Scale down
    const box = new THREE.Box3().setFromObject(comp);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    comp.scale.setScalar(0.8 / maxDim);
    comp.userData.floatOffset = i * 1.1;
    comp.userData.floatAngle = angle;
    comp.userData.floatRadius = radius;
    scene.add(comp);
    floaters.push(comp);
  });

  // Animation
  let time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.005;

    // Rotate setup slowly
    setupGroup.rotation.y = Math.sin(time * 0.3) * 0.15;

    // Float components orbit
    floaters.forEach((f, i) => {
      const angle = f.userData.floatAngle + time * 0.5;
      const r = f.userData.floatRadius;
      f.position.x = Math.cos(angle) * r;
      f.position.z = Math.sin(angle) * r;
      f.position.y = 2 + Math.sin(time * 2 + f.userData.floatOffset) * 0.5;
      f.rotation.y += 0.01;
      f.rotation.x = Math.sin(time + i) * 0.2;
    });

    // Animate lights
    cyanLight.position.x = Math.sin(time * 0.7) * 6;
    purpleLight.position.z = Math.cos(time * 0.5) * 6;

    renderer.render(scene, camera);
  }
  animate();

  // Resize handling
  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();
