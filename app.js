const STORAGE_KEY = "villaplan_wall_engine_v1";

const DEFAULT_CATALOG = {
  wallTypes: {
    structural: { name: "Load-Bearing Masonry (25cm)", thickness: 0.25, price: 85, hex: "#cbd5e1" },
    partition: { name: "Gypsum Partition (10cm)", thickness: 0.10, price: 42, hex: "#f1f5f9" }
  },
  paints: {
    matte: { name: "Pure Matte White", price: 18, hex: "#ffffff" },
    eggshell: { name: "Warm Sand Eggshell", price: 22, hex: "#f5efe6" },
    sage: { name: "Mineral Sage Satin", price: 26, hex: "#dce6df" }
  },
  tiles: {
    porcelain: { name: "Porcelain Stone 60x60", price: 65, hex: "#e2e8f0" },
    oak: { name: "Oak Wood-Look Tile", price: 78, hex: "#d6b892" },
    marble: { name: "Carrara Marble Slab", price: 115, hex: "#f8fafc" }
  },
  mep: {
    doorUnit: { name: "Interior Door + Frame", price: 320 },
    windowUnit: { name: "Double-Glazed Window", price: 480 },
    sockets: { name: "Power Socket (230V)", price: 45 },
    lights: { name: "LED Ceiling Point", price: 65 },
    water: { name: "Plumbing / Water Point", price: 140 }
  }
};

const PRESETS = {
  build3: {
    walls: [
      // --- Letter B ---
      {
        id: "b_spine",
        label: "B Vertical Spine",
        x1: 1.00, y1: 1.20, x2: 1.00, y2: 4.80,
        thickness: 0.25, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "b_w1", type: "window", offset: 0.70, width: 0.55, height: 0.65, sill: 1.00 },
          { id: "b_w2", type: "window", offset: 2.35, width: 0.55, height: 0.65, sill: 1.00 }
        ]
      },
      {
        id: "b_top",
        label: "B Top Bar",
        x1: 1.00, y1: 1.20, x2: 2.30, y2: 1.20,
        thickness: 0.20, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: [
          { id: "b_w3", type: "window", offset: 0.45, width: 0.45, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "b_mid",
        label: "B Mid Bar",
        x1: 1.00, y1: 3.00, x2: 2.20, y2: 3.00,
        thickness: 0.16, wallType: "partition", paintSku: "matte", paintSides: 2,
        openings: []
      },
      {
        id: "b_bot",
        label: "B Bottom Bar",
        x1: 1.00, y1: 4.80, x2: 2.30, y2: 4.80,
        thickness: 0.20, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: [
          { id: "b_w4", type: "window", offset: 0.45, width: 0.45, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "b_upper_r",
        label: "B Upper Right Wall",
        x1: 2.30, y1: 1.20, x2: 2.30, y2: 3.00,
        thickness: 0.20, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [
          { id: "b_w5", type: "window", offset: 0.60, width: 0.50, height: 0.60, sill: 1.05 }
        ]
      },
      {
        id: "b_lower_r",
        label: "B Lower Right Wall",
        x1: 2.30, y1: 3.00, x2: 2.30, y2: 4.80,
        thickness: 0.20, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [
          { id: "b_w6", type: "window", offset: 0.60, width: 0.50, height: 0.60, sill: 1.05 }
        ]
      },

      // --- Letter U ---
      {
        id: "u_left",
        label: "U Left Wall",
        x1: 3.00, y1: 1.20, x2: 3.00, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "u_w1", type: "window", offset: 0.80, width: 0.55, height: 0.65, sill: 1.00 },
          { id: "u_w2", type: "window", offset: 2.30, width: 0.55, height: 0.65, sill: 1.00 }
        ]
      },
      {
        id: "u_bot",
        label: "U Bottom Base",
        x1: 3.00, y1: 4.80, x2: 4.50, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: [
          { id: "u_w3", type: "window", offset: 0.50, width: 0.50, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "u_right",
        label: "U Right Wall",
        x1: 4.50, y1: 1.20, x2: 4.50, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "u_w4", type: "window", offset: 0.80, width: 0.55, height: 0.65, sill: 1.00 },
          { id: "u_w5", type: "window", offset: 2.30, width: 0.55, height: 0.65, sill: 1.00 }
        ]
      },

      // --- Letter I ---
      {
        id: "i_stem",
        label: "I Vertical Wall",
        x1: 5.30, y1: 1.20, x2: 5.30, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [
          { id: "i_w1", type: "window", offset: 0.70, width: 0.50, height: 0.60, sill: 1.05 },
          { id: "i_w2", type: "window", offset: 2.35, width: 0.50, height: 0.60, sill: 1.05 }
        ]
      },

      // --- Letter L ---
      {
        id: "l_vert",
        label: "L Vertical Wall",
        x1: 6.10, y1: 1.20, x2: 6.10, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "l_w1", type: "window", offset: 1.50, width: 0.55, height: 0.65, sill: 1.00 }
        ]
      },
      {
        id: "l_base",
        label: "L Base Wall",
        x1: 6.10, y1: 4.80, x2: 7.50, y2: 4.80,
        thickness: 0.20, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: [
          { id: "l_w2", type: "window", offset: 0.45, width: 0.50, height: 0.55, sill: 1.10 }
        ]
      },

      // --- Letter D ---
      {
        id: "d_spine",
        label: "D Vertical Spine",
        x1: 8.20, y1: 1.20, x2: 8.20, y2: 4.80,
        thickness: 0.24, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: [
          { id: "d_w1", type: "window", offset: 1.50, width: 0.55, height: 0.65, sill: 1.00 }
        ]
      },
      {
        id: "d_top",
        label: "D Top Wall",
        x1: 8.20, y1: 1.20, x2: 9.40, y2: 1.20,
        thickness: 0.20, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "d_w2", type: "window", offset: 0.35, width: 0.50, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "d_bot",
        label: "D Bottom Wall",
        x1: 8.20, y1: 4.80, x2: 9.40, y2: 4.80,
        thickness: 0.20, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "d_w3", type: "window", offset: 0.35, width: 0.50, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "d_right",
        label: "D Right Wall",
        x1: 9.40, y1: 1.20, x2: 9.40, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [
          { id: "d_w4", type: "window", offset: 0.70, width: 0.55, height: 0.65, sill: 1.00 },
          { id: "d_w5", type: "window", offset: 2.35, width: 0.55, height: 0.65, sill: 1.00 }
        ]
      },

      // --- Digit 3 ---
      {
        id: "three_top",
        label: "3 Top Wall",
        x1: 10.10, y1: 1.20, x2: 11.50, y2: 1.20,
        thickness: 0.20, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "t_w1", type: "window", offset: 0.45, width: 0.50, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "three_mid",
        label: "3 Middle Wall",
        x1: 10.30, y1: 3.00, x2: 11.50, y2: 3.00,
        thickness: 0.16, wallType: "partition", paintSku: "matte", paintSides: 2,
        openings: []
      },
      {
        id: "three_bot",
        label: "3 Bottom Wall",
        x1: 10.10, y1: 4.80, x2: 11.50, y2: 4.80,
        thickness: 0.20, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [
          { id: "t_w2", type: "window", offset: 0.45, width: 0.50, height: 0.55, sill: 1.10 }
        ]
      },
      {
        id: "three_upper_r",
        label: "3 Upper Right Wall",
        x1: 11.50, y1: 1.20, x2: 11.50, y2: 3.00,
        thickness: 0.22, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [
          { id: "t_w3", type: "window", offset: 0.60, width: 0.55, height: 0.60, sill: 1.05 }
        ]
      },
      {
        id: "three_lower_r",
        label: "3 Lower Right Wall",
        x1: 11.50, y1: 3.00, x2: 11.50, y2: 4.80,
        thickness: 0.22, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [
          { id: "t_w4", type: "window", offset: 0.60, width: 0.55, height: 0.60, sill: 1.05 }
        ]
      }
    ],
    floors: [
      { id: "b3_f1", name: "BUILD3 Plinth Slab", x: 0.70, y: 0.90, w: 11.10, d: 4.20, tileSku: "porcelain", sockets: 12, lights: 6, water: 0 }
    ]
  },
  build3_compact: {
    walls: [
      {
        id: "c_b_v", label: "B Spine", x1: 1.50, y1: 1.50, x2: 1.50, y2: 4.10,
        thickness: 0.22, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [{ id: "cw1", type: "window", offset: 1.00, width: 0.50, height: 0.60, sill: 1.00 }]
      },
      {
        id: "c_b_t", label: "B Top", x1: 1.50, y1: 1.50, x2: 2.50, y2: 1.50,
        thickness: 0.18, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: []
      },
      {
        id: "c_b_m", label: "B Mid", x1: 1.50, y1: 2.80, x2: 2.40, y2: 2.80,
        thickness: 0.14, wallType: "partition", paintSku: "matte", paintSides: 2,
        openings: []
      },
      {
        id: "c_b_b", label: "B Bot", x1: 1.50, y1: 4.10, x2: 2.50, y2: 4.10,
        thickness: 0.18, wallType: "structural", paintSku: "matte", paintSides: 2,
        openings: []
      },
      {
        id: "c_b_r1", label: "B Upper R", x1: 2.50, y1: 1.50, x2: 2.50, y2: 2.80,
        thickness: 0.18, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [{ id: "cw2", type: "window", offset: 0.40, width: 0.45, height: 0.55, sill: 1.05 }]
      },
      {
        id: "c_b_r2", label: "B Lower R", x1: 2.50, y1: 2.80, x2: 2.50, y2: 4.10,
        thickness: 0.18, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [{ id: "cw3", type: "window", offset: 0.40, width: 0.45, height: 0.55, sill: 1.05 }]
      },
      {
        id: "c_3_t", label: "3 Top", x1: 3.40, y1: 1.50, x2: 4.60, y2: 1.50,
        thickness: 0.18, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [{ id: "cw4", type: "window", offset: 0.35, width: 0.45, height: 0.55, sill: 1.05 }]
      },
      {
        id: "c_3_m", label: "3 Mid", x1: 3.60, y1: 2.80, x2: 4.60, y2: 2.80,
        thickness: 0.14, wallType: "partition", paintSku: "matte", paintSides: 2,
        openings: []
      },
      {
        id: "c_3_b", label: "3 Bot", x1: 3.40, y1: 4.10, x2: 4.60, y2: 4.10,
        thickness: 0.18, wallType: "structural", paintSku: "eggshell", paintSides: 2,
        openings: [{ id: "cw5", type: "window", offset: 0.35, width: 0.45, height: 0.55, sill: 1.05 }]
      },
      {
        id: "c_3_r1", label: "3 Upper R", x1: 4.60, y1: 1.50, x2: 4.60, y2: 2.80,
        thickness: 0.20, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [{ id: "cw6", type: "window", offset: 0.40, width: 0.45, height: 0.55, sill: 1.05 }]
      },
      {
        id: "c_3_r2", label: "3 Lower R", x1: 4.60, y1: 2.80, x2: 4.60, y2: 4.10,
        thickness: 0.20, wallType: "structural", paintSku: "sage", paintSides: 2,
        openings: [{ id: "cw7", type: "window", offset: 0.40, width: 0.45, height: 0.55, sill: 1.05 }]
      }
    ],
    floors: [
      { id: "c_f1", name: "Compact Pad", x: 1.20, y: 1.20, w: 3.70, d: 3.20, tileSku: "porcelain", sockets: 4, lights: 2, water: 0 }
    ]
  }
};

function loadInitialState() {
  const base = {
    activeTab: "tab-2d",
    walls: structuredClone(PRESETS.build3.walls),
    floors: structuredClone(PRESETS.build3.floors),
    catalog: structuredClone(DEFAULT_CATALOG),
    selected: { kind: "wall", id: "w1" }, // { kind: 'wall'|'floor', id }
    pxPerMeter: 65,
    snapStep: 0.10,
    overlayOpacity: 0.45,
    ceilingHeight: 3.00,
    paintCoats: 2,
    paintCoverage: 10,
    tileWastage: 10,
    cutaway: false
  };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...base, ...parsed, activeTab: "tab-2d" };
    }
  } catch (e) {
    console.warn("LocalStorage unavailable", e);
  }
  return base;
}

const state = loadInitialState();
let bgImage = null;
let toolMode = "select"; // 'select' | 'drawWall' | 'calibrate'
let interaction = null;

function saveState() {
  try {
    const { activeTab, ...persistable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
  } catch (e) {
    // ignore
  }
}

function wallLength(w) {
  return Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
}

function wallAngle(w) {
  return Math.atan2(w.y2 - w.y1, w.x2 - w.x1);
}

function snapVal(val) {
  const step = state.snapStep || 0.01;
  return Math.round(val / step) * step;
}

function snapPointToEndpoints(mx, my, ignoreWallId = null) {
  const thresholdMeters = 10 / state.pxPerMeter;
  for (const w of state.walls) {
    if (w.id === ignoreWallId) continue;
    if (Math.hypot(mx - w.x1, my - w.y1) <= thresholdMeters) return { x: w.x1, y: w.y1, snapped: true };
    if (Math.hypot(mx - w.x2, my - w.y2) <= thresholdMeters) return { x: w.x2, y: w.y2, snapped: true };
  }
  return { x: Number(snapVal(mx).toFixed(2)), y: Number(snapVal(my).toFixed(2)), snapped: false };
}

const canvas = document.getElementById("planCanvas");
const ctx = canvas.getContext("2d");
const inspectorTitle = document.getElementById("inspectorTitle");
const elementEditorFields = document.getElementById("elementEditorFields");
const openingsSection = document.getElementById("openingsSection");
const openingsList = document.getElementById("openingsList");
const deleteElementBtn = document.getElementById("deleteElementBtn");

// Sync UI controls on startup
document.getElementById("scaleSlider").value = state.pxPerMeter;
document.getElementById("scaleValue").textContent = `${state.pxPerMeter} px/m`;
document.getElementById("snapStepSelect").value = state.snapStep.toFixed(2);
document.getElementById("ceilingHeight").value = state.ceilingHeight.toFixed(2);
document.getElementById("paintCoats").value = state.paintCoats;
document.getElementById("paintCoverage").value = state.paintCoverage;
document.getElementById("tileWastage").value = state.tileWastage;

function setToolMode(mode) {
  toolMode = mode;
  const drawBtn = document.getElementById("drawWallModeBtn");
  const calBtn = document.getElementById("calibrateBtn");
  const banner = document.getElementById("modeBanner");

  drawBtn.classList.toggle("btn-active-mode", mode === "drawWall");
  calBtn.classList.toggle("btn-active-mode", mode === "calibrate");

  if (mode === "drawWall") {
    banner.textContent = "Draw Wall Mode: Click and drag on the canvas to trace a new wall segment (auto-snaps to existing wall corners).";
    banner.classList.remove("hidden");
  } else if (mode === "calibrate") {
    banner.textContent = "Calibration Mode: Click and drag across a wall of known length on your uploaded background plan.";
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }
}

// --- TABS ---
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    state.activeTab = target;
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(target).classList.add("active");

    if (target === "tab-3d") {
      resizeThree();
      rebuild3DScene();
    }
  });
});

// --- THREE.JS ENGINE (SEGMENT WALLS + EXACT OPENINGS) ---
const threeContainer = document.getElementById("threeContainer");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeef2f7);

const camera = new THREE.PerspectiveCamera(45, 800 / 580, 0.1, 140);
const renderer = new THREE.WebGLRenderer({ antialias: true });
threeContainer.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.78));
const dirLight = new THREE.DirectionalLight(0xffffff, 0.65);
dirLight.position.set(12, 20, 14);
scene.add(dirLight);
scene.add(new THREE.GridHelper(26, 26, 0xcbd5e1, 0xe2e8f0));

const villaGroup = new THREE.Group();
scene.add(villaGroup);

let cameraAngle = Math.PI / 4;
let cameraRadius = 17;
let cameraHeight = 13;

function updateCamera() {
  camera.position.set(
    6 + Math.cos(cameraAngle) * cameraRadius,
    cameraHeight,
    5 + Math.sin(cameraAngle) * cameraRadius
  );
  camera.lookAt(6, 1, 5);
}
updateCamera();

function resizeThree() {
  const w = threeContainer.clientWidth || 800;
  const h = threeContainer.clientHeight || 580;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

let isOrbiting = false;
let prevMouse = { x: 0, y: 0 };
renderer.domElement.addEventListener("mousedown", (e) => {
  isOrbiting = true;
  prevMouse = { x: e.clientX, y: e.clientY };
});
window.addEventListener("mouseup", () => (isOrbiting = false));
window.addEventListener("mousemove", (e) => {
  if (!isOrbiting) return;
  const dx = e.clientX - prevMouse.x;
  const dy = e.clientY - prevMouse.y;
  prevMouse = { x: e.clientX, y: e.clientY };
  cameraAngle -= dx * 0.01;
  cameraHeight = Math.max(3, Math.min(24, cameraHeight + dy * 0.08));
  updateCamera();
});
renderer.domElement.addEventListener("wheel", (e) => {
  e.preventDefault();
  cameraRadius = Math.max(6, Math.min(34, cameraRadius + e.deltaY * 0.01));
  updateCamera();
});

function rebuild3DScene() {
  while (villaGroup.children.length > 0) {
    villaGroup.remove(villaGroup.children[0]);
  }
  const wallHeight = state.cutaway ? state.ceilingHeight * 0.45 : state.ceilingHeight;
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.35,
    roughness: 0.1
  });

  // Render floor slabs
  state.floors.forEach((f) => {
    const isSel = state.selected.kind === "floor" && state.selected.id === f.id;
    const tileHex = state.catalog.tiles[f.tileSku]?.hex || "#f8fafc";
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(f.w, 0.12, f.d),
      new THREE.MeshStandardMaterial({
        color: isSel ? 0xf59e0b : new THREE.Color(tileHex),
        roughness: 0.45
      })
    );
    slab.position.set(f.x + f.w / 2, 0.06, f.y + f.d / 2);
    villaGroup.add(slab);
  });

  // Render each wall segment with its exact doors & windows
  state.walls.forEach((w) => {
    const len = wallLength(w);
    if (len < 0.05) return;

    const isSel = state.selected.kind === "wall" && state.selected.id === w.id;
    const paintHex = state.catalog.paints[w.paintSku]?.hex || "#ffffff";
    const wallMat = new THREE.MeshStandardMaterial({
      color: isSel ? 0xfbbf24 : new THREE.Color(paintHex),
      roughness: 0.85
    });

    const holder = new THREE.Group();
    holder.position.set(w.x1, 0.12, w.y1);
    holder.rotation.y = -wallAngle(w);

    const addSeg = (segOffset, segLen, segBottom, segH, mat) => {
      if (segLen <= 0.005 || segH <= 0.005) return;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(segLen, segH, w.thickness), mat);
      mesh.position.set(segOffset + segLen / 2, segBottom + segH / 2, 0);
      holder.add(mesh);
    };

    const sortedOps = [...(w.openings || [])]
      .map((op) => {
        const off = Math.max(0.05, Math.min(len - 0.25, op.offset));
        const wid = Math.max(0.25, Math.min(len - off - 0.05, op.width));
        return { ...op, offset: off, width: wid };
      })
      .sort((a, b) => a.offset - b.offset);

    let cursor = 0;
    sortedOps.forEach((op) => {
      if (op.offset > cursor) {
        addSeg(cursor, op.offset - cursor, 0, wallHeight, wallMat);
      }
      const sill = op.type === "window" ? Math.min(op.sill, wallHeight - 0.15) : 0;
      const head = Math.min(sill + op.height, wallHeight);

      if (sill > 0) addSeg(op.offset, op.width, 0, sill, wallMat);
      if (head < wallHeight) addSeg(op.offset, op.width, head, wallHeight - head, wallMat);

      if (op.type === "window" && head > sill) {
        const pane = new THREE.Mesh(new THREE.BoxGeometry(op.width, head - sill, 0.04), glassMat);
        pane.position.set(op.offset + op.width / 2, sill + (head - sill) / 2, 0);
        holder.add(pane);
      }
      cursor = op.offset + op.width;
    });

    if (cursor < len) {
      addSeg(cursor, len - cursor, 0, wallHeight, wallMat);
    }

    villaGroup.add(holder);
  });
}

function animate3D() {
  requestAnimationFrame(animate3D);
  renderer.render(scene, camera);
}
animate3D();

// --- BOQ CALCULATIONS ---
function computeWallBOQ(w) {
  const len = wallLength(w);
  const grossArea = len * state.ceilingHeight;
  const ops = w.openings || [];
  const openingsArea = ops.reduce((sum, op) => sum + op.width * op.height, 0);
  const doorCount = ops.filter((o) => o.type === "door").length;
  const windowCount = ops.filter((o) => o.type === "window").length;

  const netOneSide = Math.max(0, grossArea - openingsArea);
  const netPaintArea = netOneSide * (w.paintSides || 1);
  const paintLiters = (netPaintArea * state.paintCoats) / Math.max(1, state.paintCoverage);

  const wallTypeObj = state.catalog.wallTypes[w.wallType] || state.catalog.wallTypes.structural;
  const paintSkuObj = state.catalog.paints[w.paintSku] || state.catalog.paints.matte;

  const structureCost = netOneSide * wallTypeObj.price;
  const paintCost = paintLiters * paintSkuObj.price;
  const openingsCost =
    doorCount * state.catalog.mep.doorUnit.price +
    windowCount * state.catalog.mep.windowUnit.price;

  return {
    len,
    grossArea,
    openingsArea,
    netPaintArea,
    paintLiters,
    doorCount,
    windowCount,
    wallTypeObj,
    paintSkuObj,
    structureCost,
    paintCost,
    openingsCost,
    totalCost: structureCost + paintCost + openingsCost
  };
}

function computeFloorBOQ(f) {
  const area = f.w * f.d;
  const tileWithWastage = area * (1 + state.tileWastage / 100);
  const tileSkuObj = state.catalog.tiles[f.tileSku] || state.catalog.tiles.porcelain;
  const tileCost = tileWithWastage * tileSkuObj.price;
  const mepCost =
    (f.sockets || 0) * state.catalog.mep.sockets.price +
    (f.lights || 0) * state.catalog.mep.lights.price +
    (f.water || 0) * state.catalog.mep.water.price;
  return { area, tileWithWastage, tileSkuObj, tileCost, mepCost, totalCost: tileCost + mepCost };
}

function renderCatalogEditors() {
  const bindGroup = (elId, catKey, step) => {
    const container = document.getElementById(elId);
    container.innerHTML = Object.entries(state.catalog[catKey])
      .map(
        ([k, item]) => `
        <label class="db-row">
          <span>${item.name}</span>
          <input type="number" step="${step}" min="0" data-cat="${catKey}" data-key="${k}" value="${item.price}" />
        </label>`
      )
      .join("");
  };

  bindGroup("wallCatalogInputs", "wallTypes", 5);
  bindGroup("paintCatalogInputs", "paints", 1);
  bindGroup("tileCatalogInputs", "tiles", 5);
  bindGroup("mepCatalogInputs", "mep", 5);

  document.querySelectorAll("#tab-boq .db-row input").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const { cat, key } = e.target.dataset;
      state.catalog[cat][key].price = Math.max(0, parseFloat(e.target.value) || 0);
      saveState();
      renderBOQ();
    });
  });
}

function renderBOQ() {
  const wallsContainer = document.getElementById("boqWallsList");
  const floorsContainer = document.getElementById("boqFloorsList");
  wallsContainer.innerHTML = "";
  floorsContainer.innerHTML = "";

  let totalLen = 0;
  let totalNetPaintArea = 0;
  let totalPaintLiters = 0;
  let totalTileArea = 0;
  let grandTotal = 0;

  state.walls.forEach((w) => {
    const b = computeWallBOQ(w);
    totalLen += b.len;
    totalNetPaintArea += b.netPaintArea;
    totalPaintLiters += b.paintLiters;
    grandTotal += b.totalCost;

    const isSel = state.selected.kind === "wall" && state.selected.id === w.id;
    const card = document.createElement("div");
    card.className = `boq-card ${isSel ? "active" : ""}`;
    card.innerHTML = `
      <div class="boq-card-top">
        <span>${w.label}</span>
        <span>${b.totalCost.toFixed(0)} &euro;</span>
      </div>
      <div class="boq-card-metrics">
        <span>Length: ${b.len.toFixed(2)} m &times; Thick: ${w.thickness.toFixed(2)} m</span>
        <span>Structure (${b.wallTypeObj.name}): ${b.structureCost.toFixed(0)} &euro;</span>
        <span>Paint (${b.paintSkuObj.name}, ${w.paintSides} side${w.paintSides > 1 ? "s" : ""}): ${b.paintLiters.toFixed(1)} L (${b.paintCost.toFixed(0)} &euro;)</span>
        <span>Openings: ${b.doorCount} Door(s), ${b.windowCount} Win(s) (${b.openingsCost.toFixed(0)} &euro;)</span>
      </div>
    `;
    card.addEventListener("click", () => {
      state.selected = { kind: "wall", id: w.id };
      renderAll();
    });
    wallsContainer.appendChild(card);
  });

  state.floors.forEach((f) => {
    const b = computeFloorBOQ(f);
    totalTileArea += b.tileWithWastage;
    grandTotal += b.totalCost;

    const isSel = state.selected.kind === "floor" && state.selected.id === f.id;
    const card = document.createElement("div");
    card.className = `boq-card ${isSel ? "active" : ""}`;
    card.innerHTML = `
      <div class="boq-card-top">
        <span>${f.name}</span>
        <span>${b.totalCost.toFixed(0)} &euro;</span>
      </div>
      <div class="boq-card-metrics">
        <span>Zone: ${f.w.toFixed(2)} m &times; ${f.d.toFixed(2)} m (${b.area.toFixed(2)} m&sup2;)</span>
        <span>Tiles (${b.tileSkuObj.name}): ${b.tileWithWastage.toFixed(2)} m&sup2; (${b.tileCost.toFixed(0)} &euro;)</span>
        <span>MEP: ${f.sockets} soc, ${f.lights} lgt, ${f.water} H2O (${b.mepCost.toFixed(0)} &euro;)</span>
      </div>
    `;
    card.addEventListener("click", () => {
      state.selected = { kind: "floor", id: f.id };
      renderAll();
    });
    floorsContainer.appendChild(card);
  });

  document.getElementById("totalWallSummary").textContent = `${totalLen.toFixed(2)} m / ${totalNetPaintArea.toFixed(1)} m\u00B2`;
  document.getElementById("totalPaintLiters").textContent = `${totalPaintLiters.toFixed(1)} L`;
  document.getElementById("totalTileArea").textContent = `${totalTileArea.toFixed(2)} m\u00B2`;
  document.getElementById("grandTotalCost").textContent = `${grandTotal.toFixed(0)} \u20AC`;
}

// --- 2D RENDERING (WALLS, THICKNESS, OPENINGS, FLOOR ZONES) ---
function draw2DPlan() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const s = state.pxPerMeter;

  if (bgImage) {
    ctx.save();
    ctx.globalAlpha = state.overlayOpacity;
    ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  // 1m major grid & 0.5m sub-grid
  for (let x = 0; x <= canvas.width; x += s / 2) {
    const isMajor = Math.abs((x / s) % 1) < 0.01;
    ctx.strokeStyle = isMajor ? "#e2e8f0" : "#f1f5f9";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += s / 2) {
    const isMajor = Math.abs((y / s) % 1) < 0.01;
    ctx.strokeStyle = isMajor ? "#e2e8f0" : "#f1f5f9";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // 1. Draw Floor Zones underneath walls
  state.floors.forEach((f) => {
    const isSel = state.selected.kind === "floor" && state.selected.id === f.id;
    ctx.fillStyle = isSel ? "rgba(254, 243, 199, 0.55)" : "rgba(219, 234, 254, 0.35)";
    ctx.fillRect(f.x * s, f.y * s, f.w * s, f.d * s);
    ctx.strokeStyle = isSel ? "#d97706" : "#94a3b8";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = isSel ? 2 : 1;
    ctx.strokeRect(f.x * s, f.y * s, f.w * s, f.d * s);
    ctx.setLineDash([]);

    ctx.fillStyle = "#475569";
    ctx.font = "600 11px sans-serif";
    ctx.fillText(`${f.name} (${(f.w * f.d).toFixed(2)} m²)`, f.x * s + 8, f.y * s + 16);
  });

  // 2. Draw Wall Segments with exact thickness & openings
  state.walls.forEach((w) => {
    const len = wallLength(w);
    if (len < 0.01) return;
    const ang = wallAngle(w);
    const isSel = state.selected.kind === "wall" && state.selected.id === w.id;
    const thickPx = Math.max(4, w.thickness * s);

    ctx.save();
    ctx.translate(w.x1 * s, w.y1 * s);
    ctx.rotate(ang);

    // Wall body
    ctx.fillStyle = isSel ? "#f59e0b" : w.wallType === "structural" ? "#334155" : "#64748b";
    ctx.fillRect(0, -thickPx / 2, len * s, thickPx);

    // Openings on this wall
    (w.openings || []).forEach((op) => {
      const ox = op.offset * s;
      const ow = op.width * s;
      // Clear wall gap
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(ox, -thickPx / 2 - 1, ow, thickPx + 2);

      if (op.type === "door") {
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 1.75;
        // Door leaf
        ctx.beginPath();
        ctx.moveTo(ox, -thickPx / 2);
        ctx.lineTo(ox, -thickPx / 2 - ow);
        ctx.stroke();
        // Swing arc
        ctx.beginPath();
        ctx.arc(ox, -thickPx / 2, ow, -Math.PI / 2, 0);
        ctx.stroke();
      } else {
        // Window glazing lines
        ctx.strokeStyle = "#0284c7";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ox, -thickPx / 2, ow, thickPx);
        ctx.beginPath();
        ctx.moveTo(ox, 0);
        ctx.lineTo(ox + ow, 0);
        ctx.stroke();
      }
    });

    // Length dimension label
    ctx.fillStyle = isSel ? "#b45309" : "#0f172a";
    ctx.font = "600 11px sans-serif";
    ctx.fillText(`${len.toFixed(2)}m`, (len * s) / 2 - 16, -thickPx / 2 - 6);

    ctx.restore();

    // Endpoint handles for selected wall
    if (isSel) {
      [
        { x: w.x1 * s, y: w.y1 * s },
        { x: w.x2 * s, y: w.y2 * s }
      ].forEach((pt) => {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }
  });

  // 3. Draw active preview line (new wall or calibration)
  if (interaction && (interaction.mode === "drawWall" || interaction.mode === "calibrate")) {
    ctx.save();
    ctx.strokeStyle = interaction.mode === "drawWall" ? "#d97706" : "#1d4ed8";
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(interaction.startPx, interaction.startPy);
    ctx.lineTo(interaction.endPx, interaction.endPy);
    ctx.stroke();

    const distM = Math.hypot(interaction.endPx - interaction.startPx, interaction.endPy - interaction.startPy) / s;
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 12px sans-serif";
    ctx.fillText(`${distM.toFixed(2)} m`, (interaction.startPx + interaction.endPx) / 2 + 8, (interaction.startPy + interaction.endPy) / 2 - 8);
    ctx.restore();
  }
}

// --- INSPECTOR EDITOR ---
function renderInspector() {
  deleteElementBtn.disabled = false;

  if (state.selected.kind === "wall") {
    const w = state.walls.find((item) => item.id === state.selected.id);
    if (!w) {
      elementEditorFields.innerHTML = `<p class="small-muted">Select a wall or floor zone.</p>`;
      openingsSection.classList.add("hidden");
      return;
    }

    inspectorTitle.textContent = "Selected Wall Segment";
    openingsSection.classList.remove("hidden");
    deleteElementBtn.disabled = state.walls.length <= 1;

    const len = wallLength(w);
    const typeOpts = Object.entries(state.catalog.wallTypes)
      .map(([k, v]) => `<option value="${k}" ${w.wallType === k ? "selected" : ""}>${v.name}</option>`)
      .join("");
    const paintOpts = Object.entries(state.catalog.paints)
      .map(([k, v]) => `<option value="${k}" ${w.paintSku === k ? "selected" : ""}>${v.name}</option>`)
      .join("");

    elementEditorFields.innerHTML = `
      <label class="editor-field">
        Wall Label
        <input type="text" id="edWallLabel" value="${w.label}" />
      </label>
      <div class="two-col-inputs">
        <label class="editor-field">
          Length (m)
          <input type="number" id="edWallLen" step="0.01" min="0.20" max="30" value="${len.toFixed(2)}" />
        </label>
        <label class="editor-field">
          Thickness (m)
          <input type="number" id="edWallThick" step="0.01" min="0.05" max="0.80" value="${w.thickness.toFixed(2)}" />
        </label>
      </div>
      <div class="two-col-inputs">
        <label class="editor-field">
          Wall Type
          <select id="edWallType">${typeOpts}</select>
        </label>
        <label class="editor-field">
          Painted Faces
          <select id="edPaintSides">
            <option value="1" ${w.paintSides === 1 ? "selected" : ""}>1 Side (Exterior)</option>
            <option value="2" ${w.paintSides === 2 ? "selected" : ""}>2 Sides (Partition)</option>
          </select>
        </label>
      </div>
      <label class="editor-field">
        Wall Paint SKU
        <select id="edWallPaint">${paintOpts}</select>
      </label>
    `;

    document.getElementById("edWallLabel").addEventListener("input", (e) => {
      w.label = e.target.value;
      saveState();
      renderBOQ();
    });
    document.getElementById("edWallLen").addEventListener("input", (e) => {
      const newLen = Math.max(0.2, parseFloat(e.target.value) || 0.2);
      const ang = wallAngle(w);
      w.x2 = Number((w.x1 + Math.cos(ang) * newLen).toFixed(2));
      w.y2 = Number((w.y1 + Math.sin(ang) * newLen).toFixed(2));
      renderAll();
    });
    document.getElementById("edWallThick").addEventListener("input", (e) => {
      w.thickness = Math.max(0.05, parseFloat(e.target.value) || 0.1);
      renderAll();
    });
    document.getElementById("edWallType").addEventListener("change", (e) => {
      w.wallType = e.target.value;
      w.thickness = state.catalog.wallTypes[w.wallType].thickness;
      renderAll();
    });
    document.getElementById("edPaintSides").addEventListener("change", (e) => {
      w.paintSides = parseInt(e.target.value, 10);
      renderAll();
    });
    document.getElementById("edWallPaint").addEventListener("change", (e) => {
      w.paintSku = e.target.value;
      renderAll();
    });

    // Render openings attached to this wall
    const ops = w.openings || [];
    openingsList.innerHTML =
      ops.length === 0
        ? `<p class="small-muted">No doors or windows on this wall.</p>`
        : ops
            .map(
              (op) => `
          <div class="opening-chip" data-op-id="${op.id}">
            <div class="opening-chip-head">
              <strong>${op.type === "door" ? "Door" : "Window"}</strong>
              <button class="icon-del" title="Remove">&times;</button>
            </div>
            <div class="opening-chip-fields">
              <label>Pos (m)<input type="number" class="op-offset" step="0.01" min="0" max="25" value="${op.offset.toFixed(2)}" /></label>
              <label>Width (m)<input type="number" class="op-width" step="0.01" min="0.30" max="6" value="${op.width.toFixed(2)}" /></label>
              <label>Height (m)<input type="number" class="op-height" step="0.01" min="0.40" max="4" value="${op.height.toFixed(2)}" /></label>
            </div>
          </div>`
            )
            .join("");

    openingsList.querySelectorAll(".opening-chip").forEach((chip) => {
      const opId = chip.dataset.opId;
      const opObj = ops.find((o) => o.id === opId);
      chip.querySelector(".op-offset").addEventListener("input", (e) => {
        opObj.offset = Math.max(0, parseFloat(e.target.value) || 0);
        renderAll();
      });
      chip.querySelector(".op-width").addEventListener("input", (e) => {
        opObj.width = Math.max(0.3, parseFloat(e.target.value) || 0.8);
        renderAll();
      });
      chip.querySelector(".op-height").addEventListener("input", (e) => {
        opObj.height = Math.max(0.4, parseFloat(e.target.value) || 2.0);
        renderAll();
      });
      chip.querySelector(".icon-del").addEventListener("click", () => {
        w.openings = w.openings.filter((o) => o.id !== opId);
        renderAll();
      });
    });
  } else if (state.selected.kind === "floor") {
    const f = state.floors.find((item) => item.id === state.selected.id);
    openingsSection.classList.add("hidden");
    if (!f) return;

    inspectorTitle.textContent = "Selected Floor Zone";
    const tileOpts = Object.entries(state.catalog.tiles)
      .map(([k, v]) => `<option value="${k}" ${f.tileSku === k ? "selected" : ""}>${v.name}</option>`)
      .join("");

    elementEditorFields.innerHTML = `
      <label class="editor-field">
        Zone Name
        <input type="text" id="edFloorName" value="${f.name}" />
      </label>
      <div class="two-col-inputs">
        <label class="editor-field">
          Width (m)
          <input type="number" id="edFloorW" step="0.05" min="0.5" max="25" value="${f.w.toFixed(2)}" />
        </label>
        <label class="editor-field">
          Depth (m)
          <input type="number" id="edFloorD" step="0.05" min="0.5" max="25" value="${f.d.toFixed(2)}" />
        </label>
      </div>
      <label class="editor-field">
        Floor Tile SKU
        <select id="edFloorTile">${tileOpts}</select>
      </label>
      <div class="two-col-inputs">
        <label class="editor-field">
          Sockets
          <input type="number" id="edFloorSoc" min="0" value="${f.sockets}" />
        </label>
        <label class="editor-field">
          Light Points
          <input type="number" id="edFloorLgt" min="0" value="${f.lights}" />
        </label>
      </div>
      <label class="editor-field">
        Water Points
        <input type="number" id="edFloorH2O" min="0" value="${f.water}" />
      </label>
    `;

    document.getElementById("edFloorName").addEventListener("input", (e) => {
      f.name = e.target.value;
      renderAll();
    });
    document.getElementById("edFloorW").addEventListener("input", (e) => {
      f.w = Math.max(0.5, parseFloat(e.target.value) || 1);
      renderAll();
    });
    document.getElementById("edFloorD").addEventListener("input", (e) => {
      f.d = Math.max(0.5, parseFloat(e.target.value) || 1);
      renderAll();
    });
    document.getElementById("edFloorTile").addEventListener("change", (e) => {
      f.tileSku = e.target.value;
      renderAll();
    });
    ["edFloorSoc", "edFloorLgt", "edFloorH2O"].forEach((id) => {
      document.getElementById(id).addEventListener("input", () => {
        f.sockets = Math.max(0, parseInt(document.getElementById("edFloorSoc").value, 10) || 0);
        f.lights = Math.max(0, parseInt(document.getElementById("edFloorLgt").value, 10) || 0);
        f.water = Math.max(0, parseInt(document.getElementById("edFloorH2O").value, 10) || 0);
        saveState();
        renderBOQ();
      });
    });
  }
}

// Add Door / Window to selected wall
document.getElementById("addDoorBtn").addEventListener("click", () => {
  if (state.selected.kind !== "wall") return;
  const w = state.walls.find((item) => item.id === state.selected.id);
  if (!w) return;
  w.openings = w.openings || [];
  const defaultOffset = Math.max(0.2, Number((wallLength(w) / 2 - 0.45).toFixed(2)));
  w.openings.push({ id: `op_${Date.now()}`, type: "door", offset: defaultOffset, width: 0.90, height: 2.10, sill: 0.00 });
  renderAll();
});

document.getElementById("addWindowBtn").addEventListener("click", () => {
  if (state.selected.kind !== "wall") return;
  const w = state.walls.find((item) => item.id === state.selected.id);
  if (!w) return;
  w.openings = w.openings || [];
  const defaultOffset = Math.max(0.2, Number((wallLength(w) / 2 - 0.60).toFixed(2)));
  w.openings.push({ id: `op_${Date.now()}`, type: "window", offset: defaultOffset, width: 1.20, height: 1.30, sill: 0.90 });
  renderAll();
});

deleteElementBtn.addEventListener("click", () => {
  if (state.selected.kind === "wall" && state.walls.length > 1) {
    state.walls = state.walls.filter((w) => w.id !== state.selected.id);
    state.selected = { kind: "wall", id: state.walls[0].id };
    renderAll();
  } else if (state.selected.kind === "floor") {
    state.floors = state.floors.filter((f) => f.id !== state.selected.id);
    state.selected = { kind: "wall", id: state.walls[0].id };
    renderAll();
  }
});

// --- CANVAS POINTER INTERACTIONS ---
function getCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  const px = (e.clientX - rect.left) * (canvas.width / rect.width);
  const py = (e.clientY - rect.top) * (canvas.height / rect.height);
  return { px, py, mx: px / state.pxPerMeter, my: py / state.pxPerMeter };
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  if (l2 === 0) return { dist: Math.hypot(px - x1, py - y1), t: 0 };
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  return { dist: Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1))), t };
}

canvas.addEventListener("mousedown", (e) => {
  const { px, py, mx, my } = getCanvasCoords(e);
  const s = state.pxPerMeter;

  if (toolMode === "calibrate") {
    interaction = { mode: "calibrate", startPx: px, startPy: py, endPx: px, endPy: py };
    draw2DPlan();
    return;
  }

  if (toolMode === "drawWall") {
    const snapped = snapPointToEndpoints(mx, my);
    interaction = {
      mode: "drawWall",
      startMx: snapped.x,
      startMy: snapped.y,
      startPx: snapped.x * s,
      startPy: snapped.y * s,
      endPx: snapped.x * s,
      endPy: snapped.y * s
    };
    draw2DPlan();
    return;
  }

  // 1. Check endpoint handles or openings of currently selected wall
  if (state.selected.kind === "wall") {
    const selWall = state.walls.find((w) => w.id === state.selected.id);
    if (selWall) {
      if (Math.hypot(px - selWall.x1 * s, py - selWall.y1 * s) <= 9) {
        interaction = { mode: "dragEndpoint", wallId: selWall.id, end: 1 };
        return;
      }
      if (Math.hypot(px - selWall.x2 * s, py - selWall.y2 * s) <= 9) {
        interaction = { mode: "dragEndpoint", wallId: selWall.id, end: 2 };
        return;
      }

      // Check if clicking an opening on the selected wall to slide it
      const { dist, t } = distToSegment(mx, my, selWall.x1, selWall.y1, selWall.x2, selWall.y2);
      if (dist <= 0.35) {
        const alongM = t * wallLength(selWall);
        const hitOp = (selWall.openings || []).find(
          (op) => alongM >= op.offset - 0.1 && alongM <= op.offset + op.width + 0.1
        );
        if (hitOp) {
          interaction = {
            mode: "slideOpening",
            wallId: selWall.id,
            opId: hitOp.id,
            grabDelta: alongM - hitOp.offset
          };
          return;
        }
      }
    }
  }

  // 2. Hit-test any wall segment
  let bestWall = null;
  let bestDist = 0.35; // meters
  for (const w of state.walls) {
    const { dist } = distToSegment(mx, my, w.x1, w.y1, w.x2, w.y2);
    if (dist < bestDist) {
      bestDist = dist;
      bestWall = w;
    }
  }
  if (bestWall) {
    state.selected = { kind: "wall", id: bestWall.id };
    interaction = {
      mode: "moveWall",
      wallId: bestWall.id,
      startMx: mx,
      startMy: my,
      orig: { x1: bestWall.x1, y1: bestWall.y1, x2: bestWall.x2, y2: bestWall.y2 }
    };
    renderAll();
    return;
  }

  // 3. Hit-test floor zones
  const hitFloor = [...state.floors]
    .reverse()
    .find((f) => mx >= f.x && mx <= f.x + f.w && my >= f.y && my <= f.y + f.d);
  if (hitFloor) {
    state.selected = { kind: "floor", id: hitFloor.id };
    interaction = {
      mode: "moveFloor",
      floorId: hitFloor.id,
      offsetX: mx - hitFloor.x,
      offsetY: my - hitFloor.y
    };
    renderAll();
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (!interaction) return;
  const { px, py, mx, my } = getCanvasCoords(e);
  const s = state.pxPerMeter;

  if (interaction.mode === "calibrate") {
    interaction.endPx = px;
    interaction.endPy = py;
    draw2DPlan();
    return;
  }

  if (interaction.mode === "drawWall") {
    const snapped = snapPointToEndpoints(mx, my);
    interaction.endPx = snapped.x * s;
    interaction.endPy = snapped.y * s;
    draw2DPlan();
    return;
  }

  if (interaction.mode === "dragEndpoint") {
    const w = state.walls.find((item) => item.id === interaction.wallId);
    if (!w) return;
    const snapped = snapPointToEndpoints(mx, my, w.id);
    if (interaction.end === 1) {
      w.x1 = snapped.x;
      w.y1 = snapped.y;
    } else {
      w.x2 = snapped.x;
      w.y2 = snapped.y;
    }
    renderAll();
    return;
  }

  if (interaction.mode === "slideOpening") {
    const w = state.walls.find((item) => item.id === interaction.wallId);
    if (!w) return;
    const op = (w.openings || []).find((o) => o.id === interaction.opId);
    if (!op) return;
    const { t } = distToSegment(mx, my, w.x1, w.y1, w.x2, w.y2);
    const len = wallLength(w);
    const rawOff = t * len - interaction.grabDelta;
    op.offset = Number(Math.max(0.05, Math.min(len - op.width - 0.05, snapVal(rawOff))).toFixed(2));
    renderAll();
    return;
  }

  if (interaction.mode === "moveWall") {
    const w = state.walls.find((item) => item.id === interaction.wallId);
    if (!w) return;
    const dx = Number(snapVal(mx - interaction.startMx).toFixed(2));
    const dy = Number(snapVal(my - interaction.startMy).toFixed(2));
    w.x1 = Number((interaction.orig.x1 + dx).toFixed(2));
    w.y1 = Number((interaction.orig.y1 + dy).toFixed(2));
    w.x2 = Number((interaction.orig.x2 + dx).toFixed(2));
    w.y2 = Number((interaction.orig.y2 + dy).toFixed(2));
    renderAll();
    return;
  }

  if (interaction.mode === "moveFloor") {
    const f = state.floors.find((item) => item.id === interaction.floorId);
    if (!f) return;
    f.x = Math.max(0, Number(snapVal(mx - interaction.offsetX).toFixed(2)));
    f.y = Math.max(0, Number(snapVal(my - interaction.offsetY).toFixed(2)));
    renderAll();
  }
});

window.addEventListener("mouseup", () => {
  if (!interaction) return;
  const s = state.pxPerMeter;

  if (interaction.mode === "calibrate") {
    const distPx = Math.hypot(interaction.endPx - interaction.startPx, interaction.endPy - interaction.startPy);
    setToolMode("select");
    if (distPx > 15) {
      const meters = parseFloat(window.prompt("Real-world length of this line in meters (e.g. 5.40):", "5.00"));
      if (meters > 0) {
        state.pxPerMeter = Math.max(25, Math.min(160, Math.round(distPx / meters)));
        document.getElementById("scaleSlider").value = state.pxPerMeter;
        document.getElementById("scaleValue").textContent = `${state.pxPerMeter} px/m`;
      }
    }
    interaction = null;
    renderAll();
    return;
  }

  if (interaction.mode === "drawWall") {
    const x2 = Number((interaction.endPx / s).toFixed(2));
    const y2 = Number((interaction.endPy / s).toFixed(2));
    if (Math.hypot(x2 - interaction.startMx, y2 - interaction.startMy) >= 0.25) {
      const newWall = {
        id: `w_${Date.now()}`,
        label: `Wall ${state.walls.length + 1}`,
        x1: interaction.startMx,
        y1: interaction.startMy,
        x2,
        y2,
        thickness: 0.10,
        wallType: "partition",
        paintSku: "matte",
        paintSides: 2,
        openings: []
      };
      state.walls.push(newWall);
      state.selected = { kind: "wall", id: newWall.id };
    }
    setToolMode("select");
    interaction = null;
    renderAll();
    return;
  }

  interaction = null;
});

// --- TOOLBAR CONTROLS & EXPORTS ---
document.getElementById("drawWallModeBtn").addEventListener("click", () => {
  setToolMode(toolMode === "drawWall" ? "select" : "drawWall");
});

document.getElementById("calibrateBtn").addEventListener("click", () => {
  setToolMode(toolMode === "calibrate" ? "select" : "calibrate");
});

document.getElementById("addFloorBtn").addEventListener("click", () => {
  const newFloor = {
    id: `f_${Date.now()}`,
    name: `Floor Zone ${state.floors.length + 1}`,
    x: 2.00,
    y: 2.00,
    w: 3.50,
    d: 3.00,
    tileSku: "porcelain",
    sockets: 2,
    lights: 1,
    water: 0
  };
  state.floors.push(newFloor);
  state.selected = { kind: "floor", id: newFloor.id };
  renderAll();
});

document.getElementById("snapStepSelect").addEventListener("change", (e) => {
  state.snapStep = parseFloat(e.target.value);
  saveState();
});

document.getElementById("overlayOpacity").addEventListener("input", (e) => {
  const pct = Number(e.target.value);
  state.overlayOpacity = pct / 100;
  document.getElementById("overlayOpacityVal").textContent = `${pct}%`;
  draw2DPlan();
});

document.getElementById("scaleSlider").addEventListener("input", (e) => {
  state.pxPerMeter = Number(e.target.value);
  document.getElementById("scaleValue").textContent = `${state.pxPerMeter} px/m`;
  saveState();
  draw2DPlan();
});

["ceilingHeight", "paintCoats", "paintCoverage", "tileWastage"].forEach((id) => {
  document.getElementById(id).addEventListener("input", (e) => {
    state[id] = parseFloat(e.target.value) || 0;
    saveState();
    rebuild3DScene();
    renderBOQ();
  });
});

document.getElementById("presetSelect").addEventListener("change", (e) => {
  const preset = PRESETS[e.target.value];
  state.walls = structuredClone(preset.walls);
  state.floors = structuredClone(preset.floors);
  state.selected = { kind: "wall", id: state.walls[0].id };
  renderAll();
});

document.getElementById("resetStorageBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state.walls = structuredClone(PRESETS.build3.walls);
  state.floors = structuredClone(PRESETS.build3.floors);
  state.catalog = structuredClone(DEFAULT_CATALOG);
  state.selected = { kind: "wall", id: state.walls[0].id };
  renderCatalogEditors();
  renderAll();
});

document.getElementById("toggleCutawayBtn").addEventListener("click", (e) => {
  state.cutaway = !state.cutaway;
  e.target.textContent = state.cutaway ? "Mode: Dollhouse Cutaway" : "Mode: Full Walls";
  rebuild3DScene();
});

document.getElementById("resetCameraBtn").addEventListener("click", () => {
  cameraAngle = Math.PI / 4;
  cameraRadius = 17;
  cameraHeight = 13;
  updateCamera();
});

document.getElementById("planUpload").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    bgImage = img;
    draw2DPlan();
  };
  img.src = URL.createObjectURL(file);
});

// Export 3D .OBJ (Wall segments)
document.getElementById("exportObjBtn").addEventListener("click", () => {
  let objLines = ["# VillaPlan Studio Wall-Based 3D Export"];
  let vOffset = 1;
  const h = state.ceilingHeight;

  state.walls.forEach((w) => {
    const ang = wallAngle(w);
    const nx = -Math.sin(ang) * (w.thickness / 2);
    const ny = Math.cos(ang) * (w.thickness / 2);
    objLines.push(`o ${w.label.replace(/\s+/g, "_")}`);

    const pts = [
      [w.x1 + nx, 0, w.y1 + ny],
      [w.x2 + nx, 0, w.y2 + ny],
      [w.x2 - nx, 0, w.y2 - ny],
      [w.x1 - nx, 0, w.y1 - ny],
      [w.x1 + nx, h, w.y1 + ny],
      [w.x2 + nx, h, w.y2 + ny],
      [w.x2 - nx, h, w.y2 - ny],
      [w.x1 - nx, h, w.y1 - ny]
    ];
    pts.forEach((v) => objLines.push(`v ${v[0].toFixed(3)} ${v[1].toFixed(3)} ${v[2].toFixed(3)}`));
    const b = vOffset;
    objLines.push(`f ${b} ${b + 1} ${b + 2} ${b + 3}`);
    objLines.push(`f ${b + 4} ${b + 5} ${b + 6} ${b + 7}`);
    objLines.push(`f ${b} ${b + 1} ${b + 5} ${b + 4}`);
    objLines.push(`f ${b + 1} ${b + 2} ${b + 6} ${b + 5}`);
    objLines.push(`f ${b + 2} ${b + 3} ${b + 7} ${b + 6}`);
    objLines.push(`f ${b + 3} ${b} ${b + 4} ${b + 7}`);
    vOffset += 8;
  });

  const blob = new Blob([objLines.join("\n")], { type: "text/plain;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "villaplan-walls-3d.obj";
  a.click();
});

// Export CSV
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const rows = [
    ["Element_Type", "Name", "Dimensions_m", "Net_Area_m2", "Material_SKU", "Quantity", "Unit", "Estimated_Cost_EUR"]
  ];
  state.walls.forEach((w) => {
    const b = computeWallBOQ(w);
    rows.push([
      "Wall",
      `"${w.label}"`,
      `${b.len.toFixed(2)}x${w.thickness.toFixed(2)}`,
      b.netPaintArea.toFixed(2),
      `"${b.wallTypeObj.name} + ${b.paintSkuObj.name}"`,
      b.paintLiters.toFixed(2),
      "L_paint",
      b.totalCost.toFixed(2)
    ]);
  });
  state.floors.forEach((f) => {
    const b = computeFloorBOQ(f);
    rows.push([
      "FloorZone",
      `"${f.name}"`,
      `${f.w.toFixed(2)}x${f.d.toFixed(2)}`,
      b.area.toFixed(2),
      `"${b.tileSkuObj.name}"`,
      b.tileWithWastage.toFixed(2),
      "m2_tiles",
      b.totalCost.toFixed(2)
    ]);
  });

  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "villaplan-wall-boq.csv";
  a.click();
});

// Printable Vendor Purchase Order
document.getElementById("exportPoBtn").addEventListener("click", () => {
  let grandTotal = 0;
  const wallRows = state.walls
    .map((w) => {
      const b = computeWallBOQ(w);
      grandTotal += b.totalCost;
      return `
        <tr>
          <td><strong>Wall:</strong> ${w.label} (${b.len.toFixed(2)}m &times; ${w.thickness.toFixed(2)}m)</td>
          <td>${b.wallTypeObj.name}</td>
          <td>${b.paintSkuObj.name} (${b.paintLiters.toFixed(1)} L)</td>
          <td>${b.doorCount} Door(s), ${b.windowCount} Win(s)</td>
          <td style="text-align:right"><strong>${b.totalCost.toFixed(2)} &euro;</strong></td>
        </tr>`;
    })
    .join("");

  const floorRows = state.floors
    .map((f) => {
      const b = computeFloorBOQ(f);
      grandTotal += b.totalCost;
      return `
        <tr>
          <td><strong>Floor:</strong> ${f.name} (${f.w.toFixed(2)}m &times; ${f.d.toFixed(2)}m)</td>
          <td>${b.tileSkuObj.name} (${b.tileWithWastage.toFixed(2)} m&sup2;)</td>
          <td>&mdash;</td>
          <td>${f.sockets} soc, ${f.lights} lgt, ${f.water} H2O</td>
          <td style="text-align:right"><strong>${b.totalCost.toFixed(2)} &euro;</strong></td>
        </tr>`;
    })
    .join("");

  const poWin = window.open("", "_blank", "width=920,height=720");
  poWin.document.write(`
    <html>
    <head>
      <title>Vendor Purchase Order - VillaPlan Studio</title>
      <style>
        body { font-family: sans-serif; padding: 32px; color: #111; }
        h1 { margin-bottom: 4px; }
        .meta { color: #555; font-size: 13px; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #ddd; padding: 9px; text-align: left; }
        th { background: #f3f5f8; }
        .total { text-align: right; font-size: 18px; margin-top: 20px; color: #1d4ed8; }
      </style>
    </head>
    <body>
      <h1>Vendor Purchase Order (Wall-Based BOQ)</h1>
      <div class="meta">Generated by VillaPlan Studio &bull; Date: ${new Date().toLocaleDateString()} &bull; Wall Height: ${state.ceilingHeight.toFixed(2)} m</div>
      <table>
        <thead>
          <tr>
            <th>Element</th>
            <th>Primary Material</th>
            <th>Paint Finish (${state.paintCoats} coats)</th>
            <th>Openings / MEP</th>
            <th style="text-align:right">Subtotal</th>
          </tr>
        </thead>
        <tbody>${wallRows}${floorRows}</tbody>
      </table>
      <div class="total"><strong>Estimated Vendor Total: ${grandTotal.toFixed(2)} &euro;</strong></div>
      <script>window.onload = () => window.print();</script>
    </body>
    </html>
  `);
  poWin.document.close();
});

function renderAll() {
  saveState();
  draw2DPlan();
  renderInspector();
  rebuild3DScene();
  renderBOQ();
}

renderCatalogEditors();
renderAll();