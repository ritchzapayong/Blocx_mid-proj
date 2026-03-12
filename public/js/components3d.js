// components3d.js — Three.js 3D component model factories
// All models are procedurally generated from geometric primitives

/**
 * Color palette for components
 */
const COLORS = {
  pcbGreen: 0x1a5c2a,
  pcbDark: 0x0d2e15,
  chipBlack: 0x1a1a2e,
  metalSilver: 0x8899aa,
  metalDark: 0x556677,
  gold: 0xd4a843,
  copper: 0xb87333,
  heatsinkGrey: 0x667788,
  ramGreen: 0x2d8c4e,
  gpuBlack: 0x222233,
  fanBlack: 0x333344,
  caseGrey: 0x3a3f4b,
  caseDark: 0x2a2f3b,
  psuBlack: 0x1e1e2e,
  ssdBlue: 0x2563eb,
  monitorBlack: 0x111122,
  screenBlue: 0x1e3a5f,
  keyWhite: 0xd4d4d8,
  keyDark: 0x27272a,
  mouseGrey: 0x3f3f46,
  accentCyan: 0x06b6d4,
  accentPurple: 0xa855f7,
  white: 0xffffff,
  red: 0xef4444,
};

/**
 * Create a component 3D model by ID
 * Returns a THREE.Group
 */
function createComponentModel(id) {
  switch (id) {
    case 'motherboard': return createMotherboard();
    case 'cpu': return createCPU();
    case 'ram': return createRAM();
    case 'gpu': return createGPU();
    case 'storage': return createStorage();
    case 'psu': return createPSU();
    case 'system-unit': return createSystemUnit();
    case 'monitor': return createMonitor();
    case 'keyboard': return createKeyboard();
    case 'mouse': return createMouse();
    default: return createDefaultBox();
  }
}

function createDefaultBox() {
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshPhongMaterial({ color: COLORS.accentCyan });
  group.add(new THREE.Mesh(geo, mat));
  return group;
}

// ─── Motherboard ─────────────────────────────
function createMotherboard() {
  const group = new THREE.Group();

  // PCB board
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.08, 3.0),
    new THREE.MeshPhongMaterial({ color: COLORS.pcbGreen, specular: 0x224422 })
  );
  group.add(pcb);

  // CPU socket
  const socket = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.06, 0.7),
    new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
  );
  socket.position.set(-0.5, 0.07, -0.3);
  group.add(socket);

  // RAM slots (4 slots)
  for (let i = 0; i < 4; i++) {
    const slot = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.04, 1.4),
      new THREE.MeshPhongMaterial({ color: i < 2 ? COLORS.accentCyan : COLORS.accentPurple })
    );
    slot.position.set(0.6 + i * 0.18, 0.06, -0.2);
    group.add(slot);
  }

  // PCIe slots
  for (let i = 0; i < 3; i++) {
    const pcie = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.04, 0.1),
      new THREE.MeshPhongMaterial({ color: i === 0 ? COLORS.accentCyan : COLORS.metalDark })
    );
    pcie.position.set(-0.2, 0.06, 0.5 + i * 0.35);
    group.add(pcie);
  }

  // Chipset heatsink
  const chipset = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.15, 0.5),
    new THREE.MeshPhongMaterial({ color: COLORS.heatsinkGrey, specular: 0x999999 })
  );
  chipset.position.set(-0.5, 0.1, 0.7);
  group.add(chipset);

  // I/O shield area
  const io = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.3, 2.4),
    new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
  );
  io.position.set(-1.7, 0.15, 0);
  group.add(io);

  // Capacitors
  for (let i = 0; i < 6; i++) {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.12, 8),
      new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
    );
    cap.position.set(-1.0 + i * 0.15, 0.1, -1.1);
    group.add(cap);
  }

  // Traces (circuit lines)
  for (let i = 0; i < 12; i++) {
    const trace = new THREE.Mesh(
      new THREE.BoxGeometry(Math.random() * 1.5 + 0.3, 0.005, 0.01),
      new THREE.MeshPhongMaterial({ color: COLORS.copper, emissive: COLORS.copper, emissiveIntensity: 0.1 })
    );
    trace.position.set(
      -0.5 + Math.random() * 2,
      0.045,
      -1.2 + Math.random() * 2.5
    );
    trace.rotation.y = Math.random() * Math.PI;
    group.add(trace);
  }

  return group;
}

// ─── CPU ─────────────────────────────────────
function createCPU() {
  const group = new THREE.Group();

  // IHS (Integrated Heat Spreader)
  const ihs = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.08, 0.8),
    new THREE.MeshPhongMaterial({ color: COLORS.metalSilver, specular: 0xffffff, shininess: 80 })
  );
  group.add(ihs);

  // Die marking
  const die = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.005, 0.35),
    new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
  );
  die.position.y = 0.043;
  group.add(die);

  // Substrate
  const substrate = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.04, 0.9),
    new THREE.MeshPhongMaterial({ color: COLORS.pcbGreen })
  );
  substrate.position.y = -0.06;
  group.add(substrate);

  // Contact pads (gold pins on bottom)
  for (let x = 0; x < 8; x++) {
    for (let z = 0; z < 8; z++) {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.01, 0.03),
        new THREE.MeshPhongMaterial({ color: COLORS.gold })
      );
      pad.position.set(-0.32 + x * 0.09, -0.085, -0.32 + z * 0.09);
      group.add(pad);
    }
  }

  // Triangle marker
  const marker = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.006, 0.06),
    new THREE.MeshPhongMaterial({ color: COLORS.gold })
  );
  marker.position.set(-0.32, 0.044, -0.32);
  group.add(marker);

  return group;
}

// ─── RAM ─────────────────────────────────────
function createRAM() {
  const group = new THREE.Group();

  // PCB stick
  const stick = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 1.2, 0.08),
    new THREE.MeshPhongMaterial({ color: COLORS.ramGreen })
  );
  group.add(stick);

  // Heatspreader front
  const hs1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 1.1, 0.02),
    new THREE.MeshPhongMaterial({ color: COLORS.metalDark, specular: 0x888888, shininess: 60 })
  );
  hs1.position.z = 0.05;
  group.add(hs1);

  // Heatspreader back
  const hs2 = hs1.clone();
  hs2.position.z = -0.05;
  group.add(hs2);

  // Memory chips
  for (let i = 0; i < 8; i++) {
    const chip = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.1, 0.02),
      new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
    );
    chip.position.set(0, -0.4 + i * 0.13, 0.04);
    group.add(chip);
  }

  // Gold contacts
  for (let i = 0; i < 16; i++) {
    const contact = new THREE.Mesh(
      new THREE.BoxGeometry(0.008, 0.06, 0.07),
      new THREE.MeshPhongMaterial({ color: COLORS.gold })
    );
    contact.position.set(0, -0.58 + (i % 2) * 0.03, -0.03 + Math.floor(i / 2) * 0.01);
    if (i < 8) contact.position.x = -0.045 + i * 0.012;
    else contact.position.x = -0.045 + (i - 8) * 0.012;
    group.add(contact);
  }

  // Notch
  const notch = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.08, 0.09),
    new THREE.MeshPhongMaterial({ color: COLORS.pcbGreen, transparent: true, opacity: 0 })
  );
  notch.position.set(0.02, -0.56, 0);

  return group;
}

// ─── GPU ─────────────────────────────────────
function createGPU() {
  const group = new THREE.Group();

  // PCB
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.06, 1.0),
    new THREE.MeshPhongMaterial({ color: COLORS.gpuBlack })
  );
  group.add(pcb);

  // Cooling shroud
  const shroud = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.2, 0.95),
    new THREE.MeshPhongMaterial({ color: COLORS.caseDark, specular: 0x333333 })
  );
  shroud.position.y = -0.13;
  group.add(shroud);

  // Fans (2 fans)
  for (let f = 0; f < 2; f++) {
    const fanRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.03, 8, 24),
      new THREE.MeshPhongMaterial({ color: COLORS.fanBlack })
    );
    fanRing.rotation.x = Math.PI / 2;
    fanRing.position.set(-0.5 + f * 1.0, -0.24, 0);
    group.add(fanRing);

    // Fan blades
    for (let b = 0; b < 7; b++) {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.01, 0.06),
        new THREE.MeshPhongMaterial({ color: COLORS.metalDark, transparent: true, opacity: 0.8 })
      );
      blade.rotation.y = (b / 7) * Math.PI;
      blade.position.set(-0.5 + f * 1.0, -0.24, 0);
      group.add(blade);
    }

    // Fan center hub
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.03, 12),
      new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
    );
    hub.rotation.x = Math.PI / 2;
    hub.position.set(-0.5 + f * 1.0, -0.24, 0);
    group.add(hub);
  }

  // Backplate
  const backplate = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.02, 0.95),
    new THREE.MeshPhongMaterial({ color: COLORS.metalDark, specular: 0x666666, shininess: 40 })
  );
  backplate.position.y = 0.04;
  group.add(backplate);

  // PCIe connector
  const pcie = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.1, 0.05),
    new THREE.MeshPhongMaterial({ color: COLORS.gold })
  );
  pcie.position.set(0, 0.02, 0.52);
  group.add(pcie);

  // Display outputs
  for (let i = 0; i < 3; i++) {
    const port = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.1, 0.04),
      new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
    );
    port.position.set(-1.05 + i * 0.22, -0.08, -0.5);
    group.add(port);
  }

  // Power connector
  const power = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.12, 0.08),
    new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
  );
  power.position.set(1.0, 0.04, -0.3);
  group.add(power);

  return group;
}

// ─── Storage (SSD/HDD) ──────────────────────
function createStorage() {
  const group = new THREE.Group();

  // SSD body
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.1, 0.8),
    new THREE.MeshPhongMaterial({ color: COLORS.chipBlack, specular: 0x333333 })
  );
  group.add(body);

  // Label top
  const label = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.005, 0.6),
    new THREE.MeshPhongMaterial({ color: COLORS.ssdBlue })
  );
  label.position.y = 0.053;
  group.add(label);

  // Brand stripe
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.006, 0.08),
    new THREE.MeshPhongMaterial({ color: COLORS.accentCyan, emissive: COLORS.accentCyan, emissiveIntensity: 0.3 })
  );
  stripe.position.set(0, 0.056, 0.1);
  group.add(stripe);

  // SATA connector
  const sata = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.06, 0.06),
    new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
  );
  sata.position.set(0.35, -0.03, -0.38);
  group.add(sata);

  // Power connector
  const power = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.06, 0.06),
    new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
  );
  power.position.set(0.1, -0.03, -0.38);
  group.add(power);

  return group;
}

// ─── PSU ─────────────────────────────────────
function createPSU() {
  const group = new THREE.Group();

  // Main body
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.85, 1.4),
    new THREE.MeshPhongMaterial({ color: COLORS.psuBlack, specular: 0x222222 })
  );
  group.add(body);

  // Fan grille (honeycomb-like)
  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.02, 1.2),
    new THREE.MeshPhongMaterial({ color: COLORS.metalDark, wireframe: true })
  );
  grille.position.y = -0.43;
  group.add(grille);

  // Fan
  const fan = new THREE.Mesh(
    new THREE.TorusGeometry(0.45, 0.02, 8, 24),
    new THREE.MeshPhongMaterial({ color: COLORS.fanBlack })
  );
  fan.rotation.x = Math.PI / 2;
  fan.position.y = -0.42;
  group.add(fan);

  for (let b = 0; b < 9; b++) {
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.008, 0.05),
      new THREE.MeshPhongMaterial({ color: COLORS.metalDark, transparent: true, opacity: 0.7 })
    );
    blade.rotation.y = (b / 9) * Math.PI;
    blade.position.y = -0.42;
    group.add(blade);
  }

  // Label
  const label = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.005, 0.3),
    new THREE.MeshPhongMaterial({ color: COLORS.accentPurple })
  );
  label.position.set(0, 0.43, 0);
  group.add(label);

  // Power connectors on back
  for (let i = 0; i < 4; i++) {
    const conn = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.12, 0.06),
      new THREE.MeshPhongMaterial({ color: COLORS.chipBlack })
    );
    conn.position.set(-0.5 + i * 0.3, 0.2, -0.72);
    group.add(conn);
  }

  // AC inlet
  const inlet = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.2, 0.04),
    new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
  );
  inlet.position.set(0.4, -0.1, -0.72);
  group.add(inlet);

  return group;
}

// ─── System Unit (PC Case) ───────────────────
function createSystemUnit() {
  const group = new THREE.Group();

  // Case body
  const caseBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 2.8, 2.0),
    new THREE.MeshPhongMaterial({ color: COLORS.caseGrey, specular: 0x444444, transparent: true, opacity: 0.85 })
  );
  group.add(caseBody);

  // Front panel
  const front = new THREE.Mesh(
    new THREE.BoxGeometry(2.02, 2.82, 0.04),
    new THREE.MeshPhongMaterial({ color: COLORS.caseDark })
  );
  front.position.z = 1.02;
  group.add(front);

  // Power button
  const pwrBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16),
    new THREE.MeshPhongMaterial({ color: COLORS.accentCyan, emissive: COLORS.accentCyan, emissiveIntensity: 0.5 })
  );
  pwrBtn.rotation.x = Math.PI / 2;
  pwrBtn.position.set(0.6, 1.2, 1.04);
  group.add(pwrBtn);

  // Front RGB strip
  const rgb = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 2.5, 0.02),
    new THREE.MeshPhongMaterial({ color: COLORS.accentCyan, emissive: COLORS.accentCyan, emissiveIntensity: 0.8 })
  );
  rgb.position.set(-0.95, 0, 1.04);
  group.add(rgb);

  // USB ports
  for (let i = 0; i < 2; i++) {
    const usb = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.05, 0.03),
      new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
    );
    usb.position.set(0.2 + i * 0.2, 1.2, 1.04);
    group.add(usb);
  }

  // Glass side panel
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 2.6, 1.8),
    new THREE.MeshPhongMaterial({ color: 0x334455, transparent: true, opacity: 0.2, specular: 0xffffff, shininess: 100 })
  );
  glass.position.x = 1.02;
  group.add(glass);

  // Ventilation top
  const vent = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.03, 1.8),
    new THREE.MeshPhongMaterial({ color: COLORS.metalDark, wireframe: true })
  );
  vent.position.y = 1.42;
  group.add(vent);

  return group;
}

// ─── Monitor ─────────────────────────────────
function createMonitor() {
  const group = new THREE.Group();

  // Bezel
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 1.8, 0.08),
    new THREE.MeshPhongMaterial({ color: COLORS.monitorBlack })
  );
  group.add(bezel);

  // Screen
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 1.55, 0.02),
    new THREE.MeshPhongMaterial({
      color: COLORS.screenBlue,
      emissive: 0x0a1628,
      emissiveIntensity: 0.5,
      specular: 0x223344,
      shininess: 80
    })
  );
  screen.position.z = 0.05;
  group.add(screen);

  // Stand neck
  const neck = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.6, 0.15),
    new THREE.MeshPhongMaterial({ color: COLORS.metalDark })
  );
  neck.position.set(0, -1.2, -0.1);
  group.add(neck);

  // Stand base
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.6, 0.06, 24),
    new THREE.MeshPhongMaterial({ color: COLORS.metalDark, specular: 0x888888 })
  );
  base.position.set(0, -1.5, 0);
  group.add(base);

  // LED indicator
  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.03, 8, 8),
    new THREE.MeshPhongMaterial({ color: COLORS.accentCyan, emissive: COLORS.accentCyan, emissiveIntensity: 1.0 })
  );
  led.position.set(0, -0.85, 0.05);
  group.add(led);

  return group;
}

// ─── Keyboard ────────────────────────────────
function createKeyboard() {
  const group = new THREE.Group();

  // Keyboard body
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.1, 1.0),
    new THREE.MeshPhongMaterial({ color: COLORS.keyDark })
  );
  group.add(body);

  // Keys grid
  const keyColors = [COLORS.keyWhite, 0xcccccc];
  for (let row = 0; row < 5; row++) {
    const keysInRow = row === 4 ? 8 : 14;
    const keyWidth = row === 4 ? 0.28 : 0.16;
    const startX = -(keysInRow * (keyWidth + 0.03)) / 2;
    for (let col = 0; col < keysInRow; col++) {
      const key = new THREE.Mesh(
        new THREE.BoxGeometry(keyWidth, 0.06, 0.13),
        new THREE.MeshPhongMaterial({
          color: (row === 0 && col < 1) ? COLORS.accentCyan : keyColors[(row + col) % 2]
        })
      );
      key.position.set(
        startX + col * (keyWidth + 0.03) + keyWidth / 2,
        0.08,
        -0.35 + row * 0.19
      );
      // Slightly raised keys
      key.geometry.translate(0, 0.01, 0);
      group.add(key);
    }
  }

  // Wrist rest area
  const rest = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.04, 0.15),
    new THREE.MeshPhongMaterial({ color: 0x2a2a35 })
  );
  rest.position.set(0, 0.05, 0.55);
  group.add(rest);

  return group;
}

// ─── Mouse ───────────────────────────────────
function createMouse() {
  const group = new THREE.Group();

  // Mouse body (egg shape using sphere)
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshPhongMaterial({ color: COLORS.mouseGrey, specular: 0x666666 })
  );
  body.scale.set(1, 0.5, 1.4);
  group.add(body);

  // Base
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.38, 0.02, 24),
    new THREE.MeshPhongMaterial({ color: 0x1a1a2e })
  );
  base.scale.set(1, 1, 1.4);
  base.position.y = -0.01;
  group.add(base);

  // Left button
  const leftBtn = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.02, 0.35),
    new THREE.MeshPhongMaterial({ color: 0x4a4a5e })
  );
  leftBtn.position.set(-0.1, 0.18, -0.15);
  group.add(leftBtn);

  // Right button
  const rightBtn = leftBtn.clone();
  rightBtn.position.x = 0.1;
  group.add(rightBtn);

  // Scroll wheel
  const wheel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12),
    new THREE.MeshPhongMaterial({ color: COLORS.metalSilver })
  );
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(0, 0.19, -0.15);
  group.add(wheel);

  // DPI indicator light
  const dpi = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.01, 0.03),
    new THREE.MeshPhongMaterial({ color: COLORS.accentCyan, emissive: COLORS.accentCyan, emissiveIntensity: 0.8 })
  );
  dpi.position.set(0, 0.2, -0.35);
  group.add(dpi);

  return group;
}


// ═══════════════════════════════════════════════
// Scene helpers for Component and Modal pages
// ═══════════════════════════════════════════════

function createMiniScene(container, componentId) {
  const w = container.clientWidth;
  const h = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(2.5, 2, 3);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // Lighting
  scene.add(new THREE.AmbientLight(0x8899bb, 0.6));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(3, 4, 2);
  scene.add(dirLight);
  const accent = new THREE.PointLight(0x06b6d4, 0.4, 10);
  accent.position.set(-2, 2, 2);
  scene.add(accent);

  const mesh = createComponentModel(componentId);

  // Auto-scale to fit
  const box = new THREE.Box3().setFromObject(mesh);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const scale = 1.5 / maxDim;
  mesh.scale.setScalar(scale);

  const center = box.getCenter(new THREE.Vector3());
  mesh.position.sub(center.multiplyScalar(scale));

  scene.add(mesh);

  return { scene, camera, renderer, mesh };
}


function createDetailScene(container, componentId) {
  const w = container.clientWidth;
  const h = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(3, 2.5, 4);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x0a0e1a, 1);
  container.appendChild(renderer.domElement);

  // Enhanced lighting
  scene.add(new THREE.AmbientLight(0x8899bb, 0.5));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
  dirLight.position.set(5, 5, 3);
  scene.add(dirLight);
  const cyan = new THREE.PointLight(0x06b6d4, 0.5, 15);
  cyan.position.set(-3, 2, 3);
  scene.add(cyan);
  const purple = new THREE.PointLight(0xa855f7, 0.3, 15);
  purple.position.set(3, -1, -3);
  scene.add(purple);

  const mesh = createComponentModel(componentId);

  // Auto-scale
  const box = new THREE.Box3().setFromObject(mesh);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const scale = 2.0 / maxDim;
  mesh.scale.setScalar(scale);

  const center = box.getCenter(new THREE.Vector3());
  mesh.position.sub(center.multiplyScalar(scale));

  scene.add(mesh);

  // Mouse-based rotation
  let isDragging = false;
  let prevMouse = { x: 0, y: 0 };

  renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevMouse = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  renderer.domElement.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouse.x;
    const dy = e.clientY - prevMouse.y;
    mesh.rotation.y += dx * 0.01;
    mesh.rotation.x += dy * 0.01;
    prevMouse = { x: e.clientX, y: e.clientY };
  });

  // Zoom
  renderer.domElement.addEventListener('wheel', (e) => {
    camera.position.z += e.deltaY * 0.005;
    camera.position.z = Math.max(1.5, Math.min(10, camera.position.z));
  });

  return { scene, camera, renderer, mesh };
}
