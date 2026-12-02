const STORAGE_KEY = "villaplan_studio_state_v2";

const DEFAULT_CATALOG = {
  tiles: {
    porcelain: { name: "Porcelain Stone 60x60", price: 65, hex: "#e2e8f0" },
    oak: { name: "Oak Wood-Look Tile", price: 78, hex: "#d6b892" },
    marble: { name: "Carrara Marble Slab", price: 115, hex: "#f8fafc" }
  },
  paints: {
    matte: { name: "Pure Matte White", price: 18, hex: "#ffffff" },
    eggshell: { name: "Warm Sand Eggshell", price: 22, hex: "#f5efe6" },
    sage: { name: "Mineral Sage Satin", price: 26, hex: "#dce6df" }
  },
  mep: {
    sockets: { name: "Power Socket (230V)", price: 45 },
    lights: { name: "LED Ceiling Point", price: 65 },
    water: { name: "Plumbing / Water Point", price: 140 },
    doorUnit: { name: "Interior Door + Frame", price: 320 },
    windowUnit: { name: "Double-Glazed Window", price: 480 }
  }
};

const PRESETS = {
  serenity: [
    {
      id: "r1",
      name: "Living & Dining",
      x: 1.0,
      y: 1.0,
      w: 6.5,
      d: 5.0,
      tileSku: "oak",
      paintSku: "eggshell",
      color: "rgba(219, 234, 254, 0.72)",
      openings: [
        { id: "o1", type: "window", wall: "north", offset: 1.2, width: 1.8, height: 1.4, sill: 0.9 },
        { id: "o2", type: "window", wall: "north", offset: 3.8, width: 1.8, height: 1.4, sill: 0.9 },
        { id: "o3", type: "door", wall: "east", offset: 1.5, width: 0.9, height: 2.1, sill: 0 }
      ],
      mep: { sockets: 6, lights: 3, water: 0 }
    },
    {
      id: "r2",
      name: "Master Suite",
      x: 1.0,
      y: 6.0,
      w: 4.5,
      d: 4.0,
      tileSku: "oak",
      paintSku: "sage",
      color: "rgba(254, 243, 199, 0.72)",
      openings: [
        { id: "o4", type: "window", wall: "south", offset: 1.4, width: 1.5, height: 1.3, sill: 0.9 },
        { id: "o5", type: "door", wall: "north", offset: 3.1, width: 0.9, height: 2.1, sill: 0 }
      ],
      mep: { sockets: 4, lights: 2, water: 0 }
    },
    {
      id: "r3",
      name: "Island Kitchen",
      x: 7.5,
      y: 1.0,
      w: 4.0,
      d: 4.0,
      tileSku: "porcelain",
      paintSku: "matte",
      color: "rgba(220, 252, 231, 0.72)",
      openings: [
        { id: "o6", type: "window", wall: "east", offset: 1.2, width: 1.4, height: 1.2, sill: 1.0 },
        { id: "o7", type: "door", wall: "west", offset: 1.5, width: 0.9, height: 2.1, sill: 0 }
      ],
      mep: { sockets: 6, lights: 2, water: 2 }
    },
    {
      id: "r4",
      name: "Guest & Bath Wing",
      x: 5.5,
      y: 6.0,
      w: 4.0,
      d: 4.0,
      tileSku: "marble",
      paintSku: "matte",
      color: "rgba(237, 233, 254, 0.72)",
      openings: [
        { id: "o8", type: "window", wall: "south", offset: 1.3, width: 1.2, height: 1.2, sill: 1.0 },
        { id: "o9", type: "door", wall: "north", offset: 0.8, width: 0.8, height: 2.1, sill: 0 }
      ],
      mep: { sockets: 3, lights: 2, water: 3 }
    }
  ],
  pavilion: [
    {
      id: "p1",
      name: "Grand Atrium",
      x: 1.5,
      y: 1.5,
      w: 7.0,
      d: 5.5,
      tileSku: "marble",
      paintSku: "matte",
      color: "rgba(224, 242, 254, 0.72)",
      openings: [
        { id: "po1", type: "window", wall: "north", offset: 1.5, width: 2.2, height: 1.6, sill: 0.8 },
        { id: "po2", type: "door", wall: "south", offset: 3.0, width: 1.0, height: 2.2, sill: 0 }
      ],
      mep: { sockets: 8, lights: 4, water: 0 }
    },
    {
      id: "p2",
      name: "South Bedroom Wing",
      x: 1.5,
      y: 7.0,
      w: 5.0,
      d: 3.5,
      tileSku: "oak",
      paintSku: "eggshell",
      color: "rgba(254, 249, 195, 0.72)",
      openings: [
        { id: "po3", type: "window", wall: "south", offset: 1.6, width: 1.6, height: 1.3, sill: 0.9 },
        { id: "po4", type: "door", wall: "north", offset: 2.0, width: 0.9, height: 2.1, sill: 0 }
      ],
      mep: { sockets: 4, lights: 2, water: 0 }
    },
    {
      id: "p3",
      name: "Kitchen & Utility",
      x: 6.5,
      y: 7.0,
      w: 4.0,
      d: 3.5,
      tileSku: "porcelain",
      paintSku: "sage",
      color: "rgba(252, 231, 243, 0.72)",
      openings: [
        { id: "po5", type: "window", wall: "east", offset: 1.0, width: 1.2, height: 1.2, sill: 1.0 }
      ],
      mep: { sockets: 5, lights: 2, water: 3 }
    }
  ]
};

function loadInitialState() {
  const base = {
    activeTab: "tab-2d",
    rooms: structuredClone(PRESETS.serenity),
    catalog: structuredClone(DEFAULT_CATALOG),
    selectedId: "r1",
    pxPerMeter: 60,
    overlayOpacity: 0.45,
    ceilingHeight: 3.2,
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
let interaction = null; // { mode: 'move'|'resize'|'calibrate', handle, startMx, startMy, origRoom, startPx, startPy, endPx, endPy }
let isCalibrating = false;

function saveState() {
  try {
    const { activeTab, ...persistable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
  } catch (e) {
    // ignore quota errors
  }
}

const canvas = document.getElementById("planCanvas");
const ctx = canvas.getContext("2d");
const roomEditorFields = document.getElementById("roomEditorFields");
const openingsList = document.getElementById("openingsList");
const mepEditorFields = document.getElementById("mepEditorFields");
const deleteRoomBtn = document.getElementById("deleteRoomBtn");
const boqList = document.getElementById("boqList");

// Sync toolbar inputs on startup
document.getElementById("scaleSlider").value = state.pxPerMeter;
document.getElementById("scaleValue").textContent = `${state.pxPerMeter} px/m`;
document.getElementById("ceilingHeight").value = state.ceilingHeight;
document.getElementById("paintCoats").value = state.paintCoats;
document.getElementById("paintCoverage").value = state.paintCoverage;
document.getElementById("tileWastage").value = state.tileWastage;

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

// --- THREE.JS ENGINE WITH REAL WALL OPENINGS ---
const threeContainer = document.getElementById("threeContainer");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeef2f7);

const camera = new THREE.PerspectiveCamera(45, 800 / 580, 0.1, 120);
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
  cameraRadius = Math.max(7, Math.min(32, cameraRadius + e.deltaY * 0.01));
  updateCamera();
});

function addWallWithOpenings({ start, alongAxis, length, wallHeight, wallThickness, openings, material, glassMat }) {
  const sorted = [...openings]
    .map((op) => {
      const clampedOffset = Math.max(0.1, Math.min(length - 0.3, op.offset));
      const clampedWidth = Math.max(0.3, Math.min(length - clampedOffset - 0.1, op.width));
      return { ...op, offset: clampedOffset, width: clampedWidth };
    })
    .sort((a, b) => a.offset - b.offset);

  const placeBox = (segOffset, segLen, segBottom, segH, mat) => {
    if (segLen <= 0.01 || segH <= 0.01) return;
    const geom =
      alongAxis === "x"
        ? new THREE.BoxGeometry(segLen, segH, wallThickness)
        : new THREE.BoxGeometry(wallThickness, segH, segLen);
    const mesh = new THREE.Mesh(geom, mat);
    const mid = segOffset + segLen / 2;
    if (alongAxis === "x") {
      mesh.position.set(start.x + mid, segBottom + segH / 2 + 0.12, start.z);
    } else {
      mesh.position.set(start.x, segBottom + segH / 2 + 0.12, start.z + mid);
    }
    villaGroup.add(mesh);
  };

  let cursor = 0;
  sorted.forEach((op) => {
    if (op.offset > cursor) {
      placeBox(cursor, op.offset - cursor, 0, wallHeight, material);
    }
    const sill = op.type === "window" ? Math.min(op.sill, wallHeight - 0.2) : 0;
    const head = Math.min(sill + op.height, wallHeight);

    // Sill wall below window
    if (sill > 0) {
      placeBox(op.offset, op.width, 0, sill, material);
    }
    // Lintel above door/window
    if (head < wallHeight) {
      placeBox(op.offset, op.width, head, wallHeight - head, material);
    }
    // Glazing pane for windows
    if (op.type === "window" && head > sill) {
      const paneGeom =
        alongAxis === "x"
          ? new THREE.BoxGeometry(op.width, head - sill, 0.04)
          : new THREE.BoxGeometry(0.04, head - sill, op.width);
      const pane = new THREE.Mesh(paneGeom, glassMat);
      const mid = op.offset + op.width / 2;
      if (alongAxis === "x") {
        pane.position.set(start.x + mid, sill + (head - sill) / 2 + 0.12, start.z);
      } else {
        pane.position.set(start.x, sill + (head - sill) / 2 + 0.12, start.z + mid);
      }
      villaGroup.add(pane);
    }
    cursor = op.offset + op.width;
  });

  if (cursor < length) {
    placeBox(cursor, length - cursor, 0, wallHeight, material);
  }
}

function rebuild3DScene() {
  while (villaGroup.children.length > 0) {
    villaGroup.remove(villaGroup.children[0]);
  }
  const wallHeight = state.cutaway ? state.ceilingHeight * 0.45 : state.ceilingHeight;
  const wallThickness = 0.22;
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.35,
    roughness: 0.1
  });

  state.rooms.forEach((room) => {
    const isSelected = room.id === state.selectedId;
    const cx = room.x + room.w / 2;
    const cz = room.y + room.d / 2;

    const tileHex = state.catalog.tiles[room.tileSku]?.hex || "#f8fafc";
    const paintHex = state.catalog.paints[room.paintSku]?.hex || "#ffffff";

    const floorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(room.w, 0.12, room.d),
      new THREE.MeshStandardMaterial({
        color: isSelected ? 0xf59e0b : new THREE.Color(tileHex),
        roughness: 0.45
      })
    );
    floorMesh.position.set(cx, 0.06, cz);
    villaGroup.add(floorMesh);

    const wallMat = new THREE.MeshStandardMaterial({
      color: isSelected ? 0xfde68a : new THREE.Color(paintHex),
      roughness: 0.85
    });

    const ops = room.openings || [];
    addWallWithOpenings({
      start: { x: room.x, z: room.y },
      alongAxis: "x",
      length: room.w,
      wallHeight,
      wallThickness,
      openings: ops.filter((o) => o.wall === "north"),
      material: wallMat,
      glassMat
    });
    addWallWithOpenings({
      start: { x: room.x, z: room.y + room.d },
      alongAxis: "x",
      length: room.w,
      wallHeight,
      wallThickness,
      openings: ops.filter((o) => o.wall === "south"),
      material: wallMat,
      glassMat
    });
    addWallWithOpenings({
      start: { x: room.x, z: room.y },
      alongAxis: "z",
      length: room.d,
      wallHeight,
      wallThickness,
      openings: ops.filter((o) => o.wall === "west"),
      material: wallMat,
      glassMat
    });
    addWallWithOpenings({
      start: { x: room.x + room.w, z: room.y },
      alongAxis: "z",
      length: room.d,
      wallHeight,
      wallThickness,
      openings: ops.filter((o) => o.wall === "east"),
      material: wallMat,
      glassMat
    });
  });
}

function animate3D() {
  requestAnimationFrame(animate3D);
  renderer.render(scene, camera);
}
animate3D();

// --- BOQ & CATALOG CALCULATIONS ---
function computeRoomBOQ(room) {
  const areaSqm = room.w * room.d;
  const perimeterM = 2 * (room.w + room.d);
  const ops = room.openings || [];
  const openingsSqm = ops.reduce((sum, op) => sum + op.width * op.height, 0);
  const doorCount = ops.filter((o) => o.type === "door").length;
  const windowCount = ops.filter((o) => o.type === "window").length;

  const tileSkuObj = state.catalog.tiles[room.tileSku] || state.catalog.tiles.porcelain;
  const paintSkuObj = state.catalog.paints[room.paintSku] || state.catalog.paints.matte;

  const tileWithWastageSqm = areaSqm * (1 + state.tileWastage / 100);
  const netWallSqm = Math.max(0, perimeterM * state.ceilingHeight - openingsSqm);
  const paintLiters = (netWallSqm * state.paintCoats) / Math.max(1, state.paintCoverage);

  const tileCost = tileWithWastageSqm * tileSkuObj.price;
  const paintCost = paintLiters * paintSkuObj.price;

  const mep = room.mep || { sockets: 0, lights: 0, water: 0 };
  const mepAndOpeningsCost =
    mep.sockets * state.catalog.mep.sockets.price +
    mep.lights * state.catalog.mep.lights.price +
    mep.water * state.catalog.mep.water.price +
    doorCount * state.catalog.mep.doorUnit.price +
    windowCount * state.catalog.mep.windowUnit.price;

  const roomCost = tileCost + paintCost + mepAndOpeningsCost;

  return {
    areaSqm,
    openingsSqm,
    doorCount,
    windowCount,
    tileSkuObj,
    paintSkuObj,
    tileWithWastageSqm,
    netWallSqm,
    paintLiters,
    tileCost,
    paintCost,
    mepAndOpeningsCost,
    roomCost
  };
}

function renderCatalogEditors() {
  const tileDiv = document.getElementById("tileCatalogInputs");
  const paintDiv = document.getElementById("paintCatalogInputs");
  const mepDiv = document.getElementById("mepCatalogInputs");

  tileDiv.innerHTML = Object.entries(state.catalog.tiles)
    .map(
      ([key, item]) => `
      <label class="db-row">
        <span>${item.name}</span>
        <input type="number" step="1" min="0" data-cat="tiles" data-key="${key}" value="${item.price}" />
      </label>`
    )
    .join("");

  paintDiv.innerHTML = Object.entries(state.catalog.paints)
    .map(
      ([key, item]) => `
      <label class="db-row">
        <span>${item.name}</span>
        <input type="number" step="1" min="0" data-cat="paints" data-key="${key}" value="${item.price}" />
      </label>`
    )
    .join("");

  mepDiv.innerHTML = Object.entries(state.catalog.mep)
    .map(
      ([key, item]) => `
      <label class="db-row">
        <span>${item.name}</span>
        <input type="number" step="5" min="0" data-cat="mep" data-key="${key}" value="${item.price}" />
      </label>`
    )
    .join("");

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
  boqList.innerHTML = "";
  let totalTile = 0;
  let totalPaint = 0;
  let totalMep = 0;
  let totalCost = 0;

  state.rooms.forEach((room) => {
    const b = computeRoomBOQ(room);
    totalTile += b.tileWithWastageSqm;
    totalPaint += b.paintLiters;
    totalMep += b.mepAndOpeningsCost;
    totalCost += b.roomCost;

    const mep = room.mep || { sockets: 0, lights: 0, water: 0 };
    const card = document.createElement("div");
    card.className = `boq-card ${room.id === state.selectedId ? "active" : ""}`;
    card.innerHTML = `
      <div class="boq-card-top">
        <span>${room.name}</span>
        <span>${b.roomCost.toFixed(0)} &euro;</span>
      </div>
      <div class="boq-card-metrics">
        <span>Floor: ${room.w.toFixed(1)}m &times; ${room.d.toFixed(1)}m (${b.areaSqm.toFixed(1)} m&sup2;)</span>
        <span>Tile (${b.tileSkuObj.name}): ${b.tileWithWastageSqm.toFixed(1)} m&sup2; (${b.tileCost.toFixed(0)} &euro;)</span>
        <span>Paint (${b.paintSkuObj.name}): ${b.paintLiters.toFixed(1)} L (${b.netWallSqm.toFixed(1)} m&sup2; net, ${b.paintCost.toFixed(0)} &euro;)</span>
        <span>Openings &amp; MEP: ${b.doorCount}D / ${b.windowCount}W, ${mep.sockets} soc, ${mep.lights} lgt, ${mep.water} H2O (${b.mepAndOpeningsCost.toFixed(0)} &euro;)</span>
      </div>
    `;
    card.addEventListener("click", () => {
      state.selectedId = room.id;
      renderAll();
    });
    boqList.appendChild(card);
  });

  document.getElementById("totalTileArea").textContent = `${totalTile.toFixed(1)} m\u00B2`;
  document.getElementById("totalPaintLiters").textContent = `${totalPaint.toFixed(1)} L`;
  document.getElementById("totalMepCost").textContent = `${totalMep.toFixed(0)} \u20AC`;
  document.getElementById("grandTotalCost").textContent = `${totalCost.toFixed(0)} \u20AC`;
}

// --- 2D OVERLAY, RESIZE HANDLES & OPENINGS ---
function getResizeHandles(room) {
  const s = state.pxPerMeter;
  const x = room.x * s;
  const y = room.y * s;
  const w = room.w * s;
  const d = room.d * s;
  return [
    { id: "nw", x, y },
    { id: "ne", x: x + w, y },
    { id: "se", x: x + w, y: y + d },
    { id: "sw", x, y: y + d },
    { id: "e", x: x + w, y: y + d / 2 },
    { id: "s", x: x + w / 2, y: y + d }
  ];
}

function draw2DPlan() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (bgImage) {
    ctx.save();
    ctx.globalAlpha = state.overlayOpacity;
    ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  // 1m grid
  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += state.pxPerMeter) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += state.pxPerMeter) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  state.rooms.forEach((room) => {
    const s = state.pxPerMeter;
    const px = room.x * s;
    const py = room.y * s;
    const pw = room.w * s;
    const pd = room.d * s;
    const isSelected = room.id === state.selectedId;

    ctx.fillStyle = room.color || "rgba(219, 234, 254, 0.72)";
    ctx.fillRect(px, py, pw, pd);

    ctx.lineWidth = isSelected ? 2.5 : 1.5;
    ctx.strokeStyle = isSelected ? "#d97706" : "#334155";
    ctx.strokeRect(px, py, pw, pd);

    // Draw doors & windows along walls
    (room.openings || []).forEach((op) => {
      const opW = op.width * s;
      const opOff = op.offset * s;
      ctx.lineWidth = 4;
      ctx.strokeStyle = op.type === "door" ? "#dc2626" : "#0284c7";
      ctx.beginPath();
      if (op.wall === "north") {
        ctx.moveTo(px + opOff, py);
        ctx.lineTo(px + Math.min(pw, opOff + opW), py);
      } else if (op.wall === "south") {
        ctx.moveTo(px + opOff, py + pd);
        ctx.lineTo(px + Math.min(pw, opOff + opW), py + pd);
      } else if (op.wall === "west") {
        ctx.moveTo(px, py + opOff);
        ctx.lineTo(px, py + Math.min(pd, opOff + opW));
      } else if (op.wall === "east") {
        ctx.moveTo(px + pw, py + opOff);
        ctx.lineTo(px + pw, py + Math.min(pd, opOff + opW));
      }
      ctx.stroke();
    });

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 12px sans-serif";
    ctx.fillText(room.name, px + 8, py + 18);
    ctx.font = "11px sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText(`${room.w.toFixed(1)}m × ${room.d.toFixed(1)}m (${(room.w * room.d).toFixed(1)} m²)`, px + 8, py + 34);

    if (isSelected) {
      getResizeHandles(room).forEach((h) => {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2;
        ctx.fillRect(h.x - 4.5, h.y - 4.5, 9, 9);
        ctx.strokeRect(h.x - 4.5, h.y - 4.5, 9, 9);
      });
    }
  });

  // Draw active calibration line
  if (interaction && interaction.mode === "calibrate") {
    ctx.save();
    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(interaction.startPx, interaction.startPy);
    ctx.lineTo(interaction.endPx, interaction.endPy);
    ctx.stroke();
    ctx.restore();
  }
}

function renderRoomEditor() {
  const room = state.rooms.find((r) => r.id === state.selectedId);
  deleteRoomBtn.disabled = state.rooms.length <= 1;

  if (!room) {
    roomEditorFields.innerHTML = `<p class="small-muted">No room selected.</p>`;
    openingsList.innerHTML = "";
    mepEditorFields.innerHTML = "";
    return;
  }

  const tileOptions = Object.entries(state.catalog.tiles)
    .map(([k, v]) => `<option value="${k}" ${room.tileSku === k ? "selected" : ""}>${v.name}</option>`)
    .join("");
  const paintOptions = Object.entries(state.catalog.paints)
    .map(([k, v]) => `<option value="${k}" ${room.paintSku === k ? "selected" : ""}>${v.name}</option>`)
    .join("");

  roomEditorFields.innerHTML = `
    <label class="editor-field">
      Room Name
      <input type="text" id="edName" value="${room.name}" />
    </label>
    <div class="two-col-inputs">
      <label class="editor-field">
        Width (m)
        <input type="number" id="edW" step="0.5" min="1" max="18" value="${room.w}" />
      </label>
      <label class="editor-field">
        Depth (m)
        <input type="number" id="edD" step="0.5" min="1" max="18" value="${room.d}" />
      </label>
    </div>
    <div class="two-col-inputs">
      <label class="editor-field">
        Floor Tile SKU
        <select id="edTileSku">${tileOptions}</select>
      </label>
      <label class="editor-field">
        Wall Paint SKU
        <select id="edPaintSku">${paintOptions}</select>
      </label>
    </div>
  `;

  document.getElementById("edName").addEventListener("input", (e) => {
    room.name = e.target.value;
    saveState();
    draw2DPlan();
    renderBOQ();
  });
  document.getElementById("edW").addEventListener("input", (e) => {
    room.w = Math.max(1, parseFloat(e.target.value) || 1);
    renderAll();
  });
  document.getElementById("edD").addEventListener("input", (e) => {
    room.d = Math.max(1, parseFloat(e.target.value) || 1);
    renderAll();
  });
  document.getElementById("edTileSku").addEventListener("change", (e) => {
    room.tileSku = e.target.value;
    renderAll();
  });
  document.getElementById("edPaintSku").addEventListener("change", (e) => {
    room.paintSku = e.target.value;
    renderAll();
  });

  // Render Openings list
  const ops = room.openings || [];
  openingsList.innerHTML =
    ops.length === 0
      ? `<p class="small-muted">No doors or windows on this room.</p>`
      : ops
          .map(
            (op) => `
      <div class="opening-chip" data-op-id="${op.id}">
        <strong>${op.type === "door" ? "Door" : "Win"}</strong>
        <select class="op-wall">
          <option value="north" ${op.wall === "north" ? "selected" : ""}>N</option>
          <option value="south" ${op.wall === "south" ? "selected" : ""}>S</option>
          <option value="east" ${op.wall === "east" ? "selected" : ""}>E</option>
          <option value="west" ${op.wall === "west" ? "selected" : ""}>W</option>
        </select>
        <label>W:<input type="number" class="op-width" step="0.1" min="0.4" max="5" value="${op.width}" /></label>
        <label>Pos:<input type="number" class="op-offset" step="0.2" min="0" max="12" value="${op.offset}" /></label>
        <button class="icon-del" title="Remove">&times;</button>
      </div>`
          )
          .join("");

  openingsList.querySelectorAll(".opening-chip").forEach((row) => {
    const opId = row.dataset.opId;
    const opObj = ops.find((o) => o.id === opId);
    row.querySelector(".op-wall").addEventListener("change", (e) => {
      opObj.wall = e.target.value;
      renderAll();
    });
    row.querySelector(".op-width").addEventListener("input", (e) => {
      opObj.width = Math.max(0.4, parseFloat(e.target.value) || 0.8);
      renderAll();
    });
    row.querySelector(".op-offset").addEventListener("input", (e) => {
      opObj.offset = Math.max(0, parseFloat(e.target.value) || 0);
      renderAll();
    });
    row.querySelector(".icon-del").addEventListener("click", () => {
      room.openings = room.openings.filter((o) => o.id !== opId);
      renderAll();
    });
  });

  // Render MEP inputs
  const mep = room.mep || (room.mep = { sockets: 0, lights: 0, water: 0 });
  mepEditorFields.innerHTML = `
    <label class="editor-field">
      Sockets
      <input type="number" id="edSockets" min="0" max="40" value="${mep.sockets}" />
    </label>
    <label class="editor-field">
      Light Points
      <input type="number" id="edLights" min="0" max="30" value="${mep.lights}" />
    </label>
    <label class="editor-field">
      Water Points
      <input type="number" id="edWater" min="0" max="20" value="${mep.water}" />
    </label>
  `;
  ["edSockets", "edLights", "edWater"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      room.mep = {
        sockets: Math.max(0, parseInt(document.getElementById("edSockets").value, 10) || 0),
        lights: Math.max(0, parseInt(document.getElementById("edLights").value, 10) || 0),
        water: Math.max(0, parseInt(document.getElementById("edWater").value, 10) || 0)
      };
      saveState();
      renderBOQ();
    });
  });
}

document.getElementById("addDoorBtn").addEventListener("click", () => {
  const room = state.rooms.find((r) => r.id === state.selectedId);
  if (!room) return;
  room.openings = room.openings || [];
  room.openings.push({ id: `op_${Date.now()}`, type: "door", wall: "south", offset: 1.0, width: 0.9, height: 2.1, sill: 0 });
  renderAll();
});

document.getElementById("addWindowBtn").addEventListener("click", () => {
  const room = state.rooms.find((r) => r.id === state.selectedId);
  if (!room) return;
  room.openings = room.openings || [];
  room.openings.push({ id: `op_${Date.now()}`, type: "window", wall: "north", offset: 1.0, width: 1.4, height: 1.3, sill: 0.9 });
  renderAll();
});

deleteRoomBtn.addEventListener("click", () => {
  if (state.rooms.length <= 1) return;
  state.rooms = state.rooms.filter((r) => r.id !== state.selectedId);
  state.selectedId = state.rooms[0]?.id || null;
  renderAll();
});

// --- CANVAS POINTER INTERACTIONS (MOVE, RESIZE HANDLES, CALIBRATION) ---
function getCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  const px = (e.clientX - rect.left) * (canvas.width / rect.width);
  const py = (e.clientY - rect.top) * (canvas.height / rect.height);
  return { px, py, mx: px / state.pxPerMeter, my: py / state.pxPerMeter };
}

canvas.addEventListener("mousedown", (e) => {
  const { px, py, mx, my } = getCanvasCoords(e);

  if (isCalibrating) {
    interaction = { mode: "calibrate", startPx: px, startPy: py, endPx: px, endPy: py };
    draw2DPlan();
    return;
  }

  // 1. Check resize handles of currently selected room
  const selectedRoom = state.rooms.find((r) => r.id === state.selectedId);
  if (selectedRoom) {
    const hitHandle = getResizeHandles(selectedRoom).find(
      (h) => Math.abs(px - h.x) <= 8 && Math.abs(py - h.y) <= 8
    );
    if (hitHandle) {
      interaction = {
        mode: "resize",
        handle: hitHandle.id,
        roomId: selectedRoom.id,
        orig: { ...selectedRoom }
      };
      return;
    }
  }

  // 2. Check room body hit
  const hitRoom = [...state.rooms]
    .reverse()
    .find((r) => mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.d);

  if (hitRoom) {
    state.selectedId = hitRoom.id;
    interaction = {
      mode: "move",
      roomId: hitRoom.id,
      offsetX: mx - hitRoom.x,
      offsetY: my - hitRoom.y
    };
    renderAll();
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (!interaction) return;
  const { px, py, mx, my } = getCanvasCoords(e);

  if (interaction.mode === "calibrate") {
    interaction.endPx = px;
    interaction.endPy = py;
    draw2DPlan();
    return;
  }

  const room = state.rooms.find((r) => r.id === interaction.roomId);
  if (!room) return;
  const snap = (v) => Math.round(v * 2) / 2;

  if (interaction.mode === "move") {
    room.x = Math.max(0, snap(mx - interaction.offsetX));
    room.y = Math.max(0, snap(my - interaction.offsetY));
    renderAll();
  } else if (interaction.mode === "resize") {
    const o = interaction.orig;
    const h = interaction.handle;
    if (h.includes("e")) room.w = Math.max(1, snap(mx - o.x));
    if (h.includes("s")) room.d = Math.max(1, snap(my - o.y));
    if (h.includes("w")) {
      const right = o.x + o.w;
      const newX = Math.max(0, Math.min(right - 1, snap(mx)));
      room.x = newX;
      room.w = right - newX;
    }
    if (h.includes("n")) {
      const bottom = o.y + o.d;
      const newY = Math.max(0, Math.min(bottom - 1, snap(my)));
      room.y = newY;
      room.d = bottom - newY;
    }
    renderAll();
  }
});

window.addEventListener("mouseup", () => {
  if (interaction && interaction.mode === "calibrate") {
    const distPx = Math.hypot(
      interaction.endPx - interaction.startPx,
      interaction.endPy - interaction.startPy
    );
    isCalibrating = false;
    document.getElementById("calibrationBanner").classList.add("hidden");
    if (distPx > 15) {
      const metersStr = window.prompt("Real-world length of this line in meters (e.g., 5.0):", "5.0");
      const meters = parseFloat(metersStr);
      if (meters > 0) {
        state.pxPerMeter = Math.max(20, Math.min(150, Math.round(distPx / meters)));
        document.getElementById("scaleSlider").value = state.pxPerMeter;
        document.getElementById("scaleValue").textContent = `${state.pxPerMeter} px/m`;
      }
    }
    interaction = null;
    renderAll();
    return;
  }
  interaction = null;
});

// --- TOOLBAR & EXPORTS ---
document.getElementById("calibrateBtn").addEventListener("click", () => {
  isCalibrating = !isCalibrating;
  document.getElementById("calibrationBanner").classList.toggle("hidden", !isCalibrating);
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
  state.rooms = structuredClone(PRESETS[e.target.value]);
  state.selectedId = state.rooms[0].id;
  renderAll();
});

document.getElementById("resetStorageBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state.rooms = structuredClone(PRESETS.serenity);
  state.catalog = structuredClone(DEFAULT_CATALOG);
  state.selectedId = state.rooms[0].id;
  renderCatalogEditors();
  renderAll();
});

document.getElementById("addRoomBtn").addEventListener("click", () => {
  const idx = state.rooms.length + 1;
  const newRoom = {
    id: `room_${Date.now()}`,
    name: `Room ${idx}`,
    x: 2.0,
    y: 2.0,
    w: 3.5,
    d: 3.5,
    tileSku: "porcelain",
    paintSku: "matte",
    color: "rgba(241, 245, 249, 0.8)",
    openings: [{ id: `op_${Date.now()}`, type: "door", wall: "south", offset: 1.0, width: 0.9, height: 2.1, sill: 0 }],
    mep: { sockets: 2, lights: 1, water: 0 }
  };
  state.rooms.push(newRoom);
  state.selectedId = newRoom.id;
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

// Export 3D .OBJ
document.getElementById("exportObjBtn").addEventListener("click", () => {
  let objLines = ["# VillaPlan Studio 3D Export"];
  let vOffset = 1;
  const h = state.ceilingHeight;

  state.rooms.forEach((r) => {
    objLines.push(`o ${r.name.replace(/\s+/g, "_")}`);
    const x0 = r.x, x1 = r.x + r.w, z0 = r.y, z1 = r.y + r.d;
    const verts = [
      [x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1],
      [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]
    ];
    verts.forEach((v) => objLines.push(`v ${v[0].toFixed(3)} ${v[1].toFixed(3)} ${v[2].toFixed(3)}`));
    const b = vOffset;
    objLines.push(`f ${b} ${b + 1} ${b + 2} ${b + 3}`);
    objLines.push(`f ${b} ${b + 1} ${b + 5} ${b + 4}`);
    objLines.push(`f ${b + 1} ${b + 2} ${b + 6} ${b + 5}`);
    objLines.push(`f ${b + 2} ${b + 3} ${b + 7} ${b + 6}`);
    objLines.push(`f ${b + 3} ${b} ${b + 4} ${b + 7}`);
    vOffset += 8;
  });

  const blob = new Blob([objLines.join("\n")], { type: "text/plain;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "villaplan-model.obj";
  a.click();
});

// Export CSV
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const rows = [
    ["Room", "Area_m2", "Tile_SKU", "Tiles_m2", "Net_Walls_m2", "Paint_SKU", "Paint_L", "Doors", "Windows", "MEP_Openings_EUR", "Total_EUR"]
  ];
  state.rooms.forEach((r) => {
    const b = computeRoomBOQ(r);
    rows.push([
      `"${r.name}"`,
      b.areaSqm.toFixed(2),
      `"${b.tileSkuObj.name}"`,
      b.tileWithWastageSqm.toFixed(2),
      b.netWallSqm.toFixed(2),
      `"${b.paintSkuObj.name}"`,
      b.paintLiters.toFixed(2),
      b.doorCount,
      b.windowCount,
      b.mepAndOpeningsCost.toFixed(2),
      b.roomCost.toFixed(2)
    ]);
  });
  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "villaplan-vendor-boq.csv";
  a.click();
});

// Printable Vendor Purchase Order (PDF via Browser Print)
document.getElementById("exportPoBtn").addEventListener("click", () => {
  let grandTotal = 0;
  const rowsHtml = state.rooms
    .map((r) => {
      const b = computeRoomBOQ(r);
      grandTotal += b.roomCost;
      return `
        <tr>
          <td>${r.name}</td>
          <td>${b.tileSkuObj.name} (${b.tileWithWastageSqm.toFixed(1)} m&sup2;)</td>
          <td>${b.paintSkuObj.name} (${b.paintLiters.toFixed(1)} L)</td>
          <td>${b.doorCount}D / ${b.windowCount}W &bull; ${r.mep?.sockets || 0} soc, ${r.mep?.lights || 0} lgt, ${r.mep?.water || 0} H2O</td>
          <td style="text-align:right"><strong>${b.roomCost.toFixed(2)} &euro;</strong></td>
        </tr>`;
    })
    .join("");

  const poWin = window.open("", "_blank", "width=900,height=700");
  poWin.document.write(`
    <html>
    <head>
      <title>Vendor Purchase Order - VillaPlan Studio</title>
      <style>
        body { font-family: sans-serif; padding: 32px; color: #111; }
        h1 { margin-bottom: 4px; }
        .meta { color: #555; font-size: 13px; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        th { background: #f3f5f8; }
        .total { text-align: right; font-size: 18px; margin-top: 20px; color: #1d4ed8; }
      </style>
    </head>
    <body>
      <h1>Vendor Purchase Order (BOQ)</h1>
      <div class="meta">Generated by VillaPlan Studio &bull; Date: ${new Date().toLocaleDateString()} &bull; Ceiling Height: ${state.ceilingHeight} m</div>
      <table>
        <thead>
          <tr>
            <th>Room</th>
            <th>Flooring (incl. ${state.tileWastage}% wastage)</th>
            <th>Wall Paint (${state.paintCoats} coats)</th>
            <th>Openings &amp; MEP</th>
            <th style="text-align:right">Subtotal</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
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
  renderRoomEditor();
  rebuild3DScene();
  renderBOQ();
}

renderCatalogEditors();
renderAll();