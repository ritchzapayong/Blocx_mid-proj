// assembly.js — Assembly Simulator with click-to-place components

(function() {
  const canvas = document.getElementById('assemblyCanvas');
  if (!canvas) return;

  // ── Component definitions for assembly ──
  const assemblyComponents = [
    {
      id: 'motherboard', name: 'Motherboard', icon: '🔲',
      desc: 'The main circuit board — install this first.',
      slot: { x: 0, y: 0, z: 0 },
      order: 0
    },
    {
      id: 'cpu', name: 'CPU', icon: '⚡',
      desc: 'Central Processing Unit — place on the CPU socket.',
      slot: { x: -0.3, y: 0.25, z: -0.2 },
      order: 1
    },
    {
      id: 'ram', name: 'RAM', icon: '💾',
      desc: 'Memory modules — insert into RAM slots.',
      slot: { x: 0.5, y: 0.5, z: -0.1 },
      order: 2
    },
    {
      id: 'gpu', name: 'GPU', icon: '🎮',
      desc: 'Graphics card — insert into PCIe x16 slot.',
      slot: { x: -0.1, y: -0.1, z: 0.4 },
      order: 3
    },
    {
      id: 'storage', name: 'Storage (SSD)', icon: '💿',
      desc: 'Solid State Drive — mount in drive bay.',
      slot: { x: 1.2, y: -0.3, z: 0.8 },
      order: 4
    },
    {
      id: 'psu', name: 'Power Supply', icon: '🔌',
      desc: 'PSU — install at the bottom of the case.',
      slot: { x: 0, y: -1.0, z: 0 },
      order: 5
    }
  ];

  const state = {
    placed: new Set(),
    selectedComponent: null,
    hoveredSlot: null,
  };

  // ── Sidebar population ──
  const componentList = document.getElementById('componentList');
  assemblyComponents.forEach(comp => {
    const item = document.createElement('div');
    item.className = 'component-item';
    item.id = `item-${comp.id}`;
    item.innerHTML = `
      <div class="item-icon">${comp.icon}</div>
      <div class="item-info">
        <h4>${comp.name}</h4>
        <p>${comp.desc}</p>
      </div>
    `;
    item.addEventListener('click', () => selectComponent(comp));
    componentList.appendChild(item);
  });

  function selectComponent(comp) {
    if (state.placed.has(comp.id)) return;
    state.selectedComponent = comp;
    // Highlight selected item in sidebar
    document.querySelectorAll('.component-item').forEach(el => {
      el.style.borderColor = '';
      el.style.background = '';
    });
    const el = document.getElementById(`item-${comp.id}`);
    if (el) {
      el.style.borderColor = 'rgba(6, 182, 212, 0.6)';
      el.style.background = 'rgba(6, 182, 212, 0.08)';
    }
    // Show the slot highlight in 3D
    updateSlotHighlights();
  }

  function updateProgress() {
    const total = assemblyComponents.length;
    const done = state.placed.size;
    document.getElementById('progressText').textContent = `${done} / ${total}`;
    document.getElementById('progressFill').style.width = `${(done / total) * 100}%`;

    if (done === total) {
      showCompletionMessage();
    }
  }

  function showCompletionMessage() {
    const tooltip = document.getElementById('assemblyTooltip');
    document.getElementById('tooltipTitle').textContent = '🎉 Assembly Complete!';
    document.getElementById('tooltipDesc').textContent = 'Congratulations! You\'ve successfully assembled all components. The PC is ready to boot!';
    tooltip.classList.add('visible');
    tooltip.style.top = '50%';
    tooltip.style.left = '50%';
    tooltip.style.transform = 'translate(-50%, -50%)';
    setTimeout(() => tooltip.classList.remove('visible'), 4000);
  }

  // ── Three.js Scene ──
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0e1a);
  scene.fog = new THREE.Fog(0x0a0e1a, 15, 30);

  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(5, 4, 7);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvas.appendChild(renderer.domElement);

  // Lighting
  scene.add(new THREE.AmbientLight(0x8899bb, 0.4));
  const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
  mainLight.position.set(5, 8, 5);
  mainLight.castShadow = true;
  scene.add(mainLight);

  const cyanLight = new THREE.PointLight(0x06b6d4, 0.5, 15);
  cyanLight.position.set(-4, 3, 4);
  scene.add(cyanLight);

  const purpleLight = new THREE.PointLight(0xa855f7, 0.3, 15);
  purpleLight.position.set(4, 2, -4);
  scene.add(purpleLight);

  // Grid floor
  const gridHelper = new THREE.GridHelper(20, 30, 0x1a2a3a, 0x111825);
  gridHelper.position.y = -2;
  scene.add(gridHelper);

  // PC Case wireframe outline
  const caseGeo = new THREE.BoxGeometry(3, 4, 3);
  const caseEdges = new THREE.EdgesGeometry(caseGeo);
  const caseLine = new THREE.LineSegments(
    caseEdges,
    new THREE.LineBasicMaterial({ color: 0x334455, transparent: true, opacity: 0.5 })
  );
  caseLine.position.y = 0;
  scene.add(caseLine);

  // Slot markers (glowing indicators where components go)
  const slotMarkers = {};
  const slotMeshes = [];

  assemblyComponents.forEach(comp => {
    const markerGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const markerMat = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.0,
      wireframe: true
    });
    const marker = new THREE.Mesh(markerGeo, markerMat);
    marker.position.set(comp.slot.x, comp.slot.y, comp.slot.z);
    marker.userData.componentId = comp.id;
    scene.add(marker);
    slotMarkers[comp.id] = marker;
    slotMeshes.push(marker);
  });

  // Placed component meshes
  const placedMeshes = {};

  function updateSlotHighlights() {
    Object.entries(slotMarkers).forEach(([id, marker]) => {
      if (state.placed.has(id)) {
        marker.material.opacity = 0;
        return;
      }
      if (state.selectedComponent && state.selectedComponent.id === id) {
        marker.material.opacity = 0.6;
        marker.material.emissiveIntensity = 0.8;
        marker.scale.setScalar(1.3);
      } else {
        marker.material.opacity = 0.15;
        marker.material.emissiveIntensity = 0.2;
        marker.scale.setScalar(1.0);
      }
    });
  }

  function placeComponent(comp) {
    if (state.placed.has(comp.id)) return;

    state.placed.add(comp.id);

    // Create the 3D model and animate it into position
    const model = createComponentModel(comp.id);

    // Scale to fit
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    let targetScale;
    switch (comp.id) {
      case 'motherboard': targetScale = 1.8 / maxDim; break;
      case 'psu': targetScale = 1.2 / maxDim; break;
      case 'gpu': targetScale = 1.4 / maxDim; break;
      default: targetScale = 0.8 / maxDim;
    }
    model.scale.setScalar(0.01); // Start tiny for animation

    // Center the model
    const center = box.getCenter(new THREE.Vector3());
    model.position.set(
      comp.slot.x - center.x * targetScale,
      comp.slot.y + 3, // Start above for drop animation
      comp.slot.z - center.z * targetScale
    );

    scene.add(model);
    placedMeshes[comp.id] = { mesh: model, targetScale, targetY: comp.slot.y - center.y * targetScale };

    // Animate
    const startTime = performance.now();
    function animateDrop() {
      const elapsed = (performance.now() - startTime) / 1000;
      const t = Math.min(1, elapsed / 0.6);
      const eased = 1 - Math.pow(1 - t, 3); // ease out cubic

      model.scale.setScalar(targetScale * eased);
      model.position.y = (comp.slot.y + 3) + (placedMeshes[comp.id].targetY - (comp.slot.y + 3)) * eased;

      if (t < 1) {
        requestAnimationFrame(animateDrop);
      } else {
        // Flash effect
        flashSlot(comp.id);
      }
    }
    animateDrop();

    // Mark sidebar item
    const item = document.getElementById(`item-${comp.id}`);
    if (item) item.classList.add('placed');

    state.selectedComponent = null;
    updateSlotHighlights();
    updateProgress();
  }

  function flashSlot(id) {
    const marker = slotMarkers[id];
    if (!marker) return;
    marker.material.opacity = 0.8;
    marker.material.color.setHex(0x10b981);
    marker.material.emissive.setHex(0x10b981);
    marker.material.emissiveIntensity = 1.5;

    setTimeout(() => {
      marker.material.opacity = 0;
    }, 400);
  }

  function removeAllComponents() {
    state.placed.clear();
    state.selectedComponent = null;

    Object.values(placedMeshes).forEach(({ mesh }) => {
      scene.remove(mesh);
    });
    Object.keys(placedMeshes).forEach(k => delete placedMeshes[k]);

    document.querySelectorAll('.component-item').forEach(el => {
      el.classList.remove('placed');
      el.style.borderColor = '';
      el.style.background = '';
    });

    updateSlotHighlights();
    updateProgress();
  }

  // ── Raycasting for click-to-place ──
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  renderer.domElement.addEventListener('click', (e) => {
    if (!state.selectedComponent) return;

    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(slotMeshes, false);

    if (intersects.length > 0) {
      const hit = intersects[0].object;
      if (hit.userData.componentId === state.selectedComponent.id) {
        placeComponent(state.selectedComponent);
      }
    } else {
      // Allow clicking anywhere to place the selected component
      placeComponent(state.selectedComponent);
    }
  });

  // Tooltip on hover
  const tooltip = document.getElementById('assemblyTooltip');
  renderer.domElement.addEventListener('mousemove', (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    // Check placed meshes for hover info
    const allPlaced = Object.entries(placedMeshes).map(([id, { mesh }]) => {
      mesh.userData.componentId = id;
      return mesh;
    });

    // Check all children recursively
    const allObjects = [];
    allPlaced.forEach(m => {
      m.traverse(child => {
        if (child.isMesh) {
          child.userData.rootId = m.userData.componentId;
          allObjects.push(child);
        }
      });
    });

    const intersects = raycaster.intersectObjects(allObjects, false);
    if (intersects.length > 0) {
      const rootId = intersects[0].object.userData.rootId;
      const comp = assemblyComponents.find(c => c.id === rootId);
      if (comp) {
        document.getElementById('tooltipTitle').textContent = comp.name;
        document.getElementById('tooltipDesc').textContent = comp.desc;
        tooltip.classList.add('visible');
        tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
        tooltip.style.top = (e.clientY - rect.top - 70) + 'px';
        tooltip.style.transform = 'none';
      }
    } else {
      tooltip.classList.remove('visible');
    }
  });

  // ── Camera controls ──
  let isDragging = false;
  let prevMouse = { x: 0, y: 0 };
  let cameraAngle = { theta: 0.8, phi: 0.6 };
  let cameraDistance = 9;

  function updateCameraFromAngles() {
    camera.position.x = Math.sin(cameraAngle.theta) * Math.cos(cameraAngle.phi) * cameraDistance;
    camera.position.y = Math.sin(cameraAngle.phi) * cameraDistance;
    camera.position.z = Math.cos(cameraAngle.theta) * Math.cos(cameraAngle.phi) * cameraDistance;
    camera.lookAt(0, 0, 0);
  }
  updateCameraFromAngles();

  renderer.domElement.addEventListener('mousedown', (e) => {
    if (e.button === 2 || e.button === 1) { // right or middle click for camera rotation
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
      e.preventDefault();
    }
  });

  renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());

  window.addEventListener('mouseup', () => { isDragging = false; });

  renderer.domElement.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouse.x;
    const dy = e.clientY - prevMouse.y;
    cameraAngle.theta -= dx * 0.005;
    cameraAngle.phi = Math.max(0.1, Math.min(1.4, cameraAngle.phi + dy * 0.005));
    updateCameraFromAngles();
    prevMouse = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('wheel', (e) => {
    cameraDistance = Math.max(3, Math.min(18, cameraDistance + e.deltaY * 0.01));
    updateCameraFromAngles();
  });

  // ── Control buttons ──
  document.getElementById('rotateLeftBtn').addEventListener('click', () => {
    cameraAngle.theta -= 0.3;
    updateCameraFromAngles();
  });
  document.getElementById('rotateRightBtn').addEventListener('click', () => {
    cameraAngle.theta += 0.3;
    updateCameraFromAngles();
  });
  document.getElementById('resetViewBtn').addEventListener('click', () => {
    cameraAngle = { theta: 0.8, phi: 0.6 };
    cameraDistance = 9;
    updateCameraFromAngles();
  });
  document.getElementById('disassembleBtn').addEventListener('click', () => {
    removeAllComponents();
  });
  document.getElementById('resetBtn').addEventListener('click', () => {
    removeAllComponents();
  });

  // ── Animation loop ──
  let time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Pulse slot markers
    Object.entries(slotMarkers).forEach(([id, marker]) => {
      if (!state.placed.has(id)) {
        const pulse = 0.5 + Math.sin(time * 3) * 0.3;
        if (state.selectedComponent && state.selectedComponent.id === id) {
          marker.material.opacity = 0.4 + pulse * 0.4;
          marker.scale.setScalar(1.1 + Math.sin(time * 2) * 0.15);
        }
      }
    });

    // Subtle rotation on placed components
    Object.values(placedMeshes).forEach(({ mesh }) => {
      mesh.rotation.y = Math.sin(time * 0.3) * 0.02;
    });

    renderer.render(scene, camera);
  }
  animate();

  // ── Resize ──
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();
