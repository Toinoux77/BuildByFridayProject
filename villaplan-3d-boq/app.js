const PRESETS = {
  serenity: [
    { id: "r1", name: "Salon & Séjour", x: 1.0, y: 1.0, w: 6.5, d: 5.0, openingsSqm: 6.5, color: "rgba(219, 234, 254, 0.75)" },
    { id: "r2", name: "Suite Parentale", x: 1.0, y: 6.0, w: 4.5, d: 4.0, openingsSqm: 3.2, color: "rgba(254, 243, 199, 0.75)" },
    { id: "r3", name: "Cuisine Îlot", x: 7.5, y: 1.0, w: 4.0, d: 4.0, openingsSqm: 2.8, color: "rgba(220, 252, 231, 0.75)" },
    { id: "r4", name: "Suite Invité", x: 5.5, y: 6.0, w: 4.0, d: 4.0, openingsSqm: 2.4, color: "rgba(237, 233, 254, 0.75)" }
  ],
  pavilion: [
    { id: "p1", name: "Grand Atrium", x: 1.5, y: 1.5, w: 7.0, d: 5.5, openingsSqm: 8.0, color: "rgba(224, 242, 254, 0.75)" },
    { id: "p2", name: "Aile Nuit Sud", x: 1.5, y: 7.0, w: 5.0, d: 3.5, openingsSqm: 2.5, color: "rgba(254, 249, 195, 0.75)" },
    { id: "p3", name: "Bureau & Galerie", x: 6.5, y: 7.0, w: 4.0, d: 3.5, openingsSqm: 2.2, color: "rgba(252, 231, 243, 0.75)" }
  ]
};

const state = {
  activeTab: "tab-2d",
  rooms: structuredClone(PRESETS.serenity),
  selectedId: "r1",
  pxPerMeter: 60,
  overlayOpacity: 0.45,
  ceilingHeight: 3.2,
  paintCoats: 2,
  paintCoverage: 10,
  tileWastage: 10,
  tilePrice: 65,
  paintPrice: 18,
  cutaway: false,
  bgImage: null,
  draggingId: null,
  dragOffsetMeters: { x: 0, y: 0 }
};

const canvas = document.getElementById("planCanvas");
const ctx = canvas.getContext("2d");
const roomEditorFields = document.getElementById("roomEditorFields");
const deleteRoomBtn = document.getElementById("deleteRoomBtn");
const boqList = document.getElementById("boqList");

// --- ONGLETS ---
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

// --- THREE.JS ---
const threeContainer = document.getElementById("threeContainer");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeef2f7);

const camera = new THREE.PerspectiveCamera(45, 800 / 580, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
threeContainer.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.75));
const dirLight = new THREE.DirectionalLight(0xffffff, 0.65);
dirLight.position.set(10, 18, 12);
scene.add(dirLight);
scene.add(new THREE.GridHelper(24, 24, 0xcbd5e1, 0xe2e8f0));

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
  cameraHeight = Math.max(3, Math.min(22, cameraHeight + dy * 0.08));
  updateCamera();
});

function rebuild3DScene() {
  while (villaGroup.children.length > 0) {
    villaGroup.remove(villaGroup.children[0]);
  }
  const wallHeight = state.cutaway ? state.ceilingHeight * 0.45 : state.ceilingHeight;
  const wallThickness = 0.22;

  state.rooms.forEach((room) => {
    const isSelected = room.id === state.selectedId;
    const cx = room.x + room.w / 2;
    const cz = room.y + room.d / 2;

    const floorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(room.w, 0.12, room.d),
      new THREE.MeshStandardMaterial({ color: isSelected ? 0xf59e0b : 0xf8fafc, roughness: 0.4 })
    );
    floorMesh.position.set(cx, 0.06, cz);
    villaGroup.add(floorMesh);

    const wallMat = new THREE.MeshStandardMaterial({
      color: isSelected ? 0xfbbf24 : 0xffffff,
      roughness: 0.85
    });

    [room.y, room.y + room.d].forEach((zPos) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(room.w, wallHeight, wallThickness), wallMat);
      m.position.set(cx, wallHeight / 2 + 0.12, zPos);
      villaGroup.add(m);
    });

    [room.x, room.x + room.w].forEach((xPos) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(wallThickness, wallHeight, room.d), wallMat);
      m.position.set(xPos, wallHeight / 2 + 0.12, cz);
      villaGroup.add(m);
    });
  });
}

function animate3D() {
  requestAnimationFrame(animate3D);
  renderer.render(scene, camera);
}
animate3D();

// --- CALCUL BOQ ---
function computeRoomBOQ(room) {
  const areaSqm = room.w * room.d;
  const perimeterM = 2 * (room.w + room.d);
  const tileWithWastageSqm = areaSqm * (1 + state.tileWastage / 100);
  const netWallSqm = Math.max(0, perimeterM * state.ceilingHeight - room.openingsSqm);
  const paintLiters = (netWallSqm * state.paintCoats) / Math.max(1, state.paintCoverage);
  const roomCost = tileWithWastageSqm * state.tilePrice + paintLiters * state.paintPrice;
  return { areaSqm, perimeterM, tileWithWastageSqm, netWallSqm, paintLiters, roomCost };
}

function renderBOQ() {
  boqList.innerHTML = "";
  let totalTile = 0;
  let totalPaint = 0;
  let totalCost = 0;

  state.rooms.forEach((room) => {
    const b = computeRoomBOQ(room);
    totalTile += b.tileWithWastageSqm;
    totalPaint += b.paintLiters;
    totalCost += b.roomCost;

    const card = document.createElement("div");
    card.className = `boq-card ${room.id === state.selectedId ? "active" : ""}`;
    card.innerHTML = `
      <div class="boq-card-top">
        <span>${room.name}</span>
        <span>${b.roomCost.toFixed(0)} €</span>
      </div>
      <div class="boq-card-metrics">
        <span>Sol : ${room.w.toFixed(1)}m × ${room.d.toFixed(1)}m (${b.areaSqm.toFixed(1)} m²)</span>
        <span>Carrelage : ${b.tileWithWastageSqm.toFixed(1)} m²</span>
        <span>Peinture : ${b.paintLiters.toFixed(1)} L (${b.netWallSqm.toFixed(1)} m² murs)</span>
      </div>
    `;
    card.addEventListener("click", () => {
      state.selectedId = room.id;
      renderAll();
    });
    boqList.appendChild(card);
  });

  document.getElementById("totalTileArea").textContent = `${totalTile.toFixed(1)} m²`;
  document.getElementById("totalPaintLiters").textContent = `${totalPaint.toFixed(1)} L`;
  document.getElementById("grandTotalCost").textContent = `${totalCost.toFixed(0)} €`;
}

// --- CALQUE & PLAN 2D ---
function draw2DPlan() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.bgImage) {
    ctx.save();
    ctx.globalAlpha = state.overlayOpacity;
    ctx.drawImage(state.bgImage, 0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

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
    const px = room.x * state.pxPerMeter;
    const py = room.y * state.pxPerMeter;
    const pw = room.w * state.pxPerMeter;
    const pd = room.d * state.pxPerMeter;
    const isSelected = room.id === state.selectedId;

    ctx.fillStyle = room.color || "rgba(219, 234, 254, 0.75)";
    ctx.fillRect(px, py, pw, pd);

    ctx.lineWidth = isSelected ? 3 : 1.5;
    ctx.strokeStyle = isSelected ? "#d97706" : "#334155";
    ctx.strokeRect(px, py, pw, pd);

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 12px sans-serif";
    ctx.fillText(room.name, px + 8, py + 18);
    ctx.font = "11px sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText(`${(room.w * room.d).toFixed(1)} m²`, px + 8, py + 34);
  });
}

function renderRoomEditor() {
  const room = state.rooms.find((r) => r.id === state.selectedId);
  deleteRoomBtn.disabled = state.rooms.length <= 1;

  if (!room) {
    roomEditorFields.innerHTML = `<p class="small-muted">Aucune pièce sélectionnée.</p>`;
    return;
  }

  roomEditorFields.innerHTML = `
    <label class="editor-field">
      Nom de la pièce
      <input type="text" id="edName" value="${room.name}" />
    </label>
    <label class="editor-field">
      Ouvertures (m²)
      <input type="number" id="edOpenings" step="0.2" min="0" value="${room.openingsSqm}" />
    </label>
    <label class="editor-field">
      Largeur (m)
      <input type="number" id="edW" step="0.5" min="1" max="15" value="${room.w}" />
    </label>
    <label class="editor-field">
      Profondeur (m)
      <input type="number" id="edD" step="0.5" min="1" max="15" value="${room.d}" />
    </label>
  `;

  document.getElementById("edName").addEventListener("input", (e) => {
    room.name = e.target.value;
    renderAll();
  });
  document.getElementById("edOpenings").addEventListener("input", (e) => {
    room.openingsSqm = Math.max(0, parseFloat(e.target.value) || 0);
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
}

deleteRoomBtn.addEventListener("click", () => {
  if (state.rooms.length <= 1) return;
  state.rooms = state.rooms.filter((r) => r.id !== state.selectedId);
  state.selectedId = state.rooms[0]?.id || null;
  renderAll();
});

canvas.addEventListener("mousedown", (e) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = ((e.clientX - rect.left) * scaleX) / state.pxPerMeter;
  const my = ((e.clientY - rect.top) * scaleY) / state.pxPerMeter;

  const hit = [...state.rooms]
    .reverse()
    .find((r) => mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.d);

  if (hit) {
    state.selectedId = hit.id;
    state.draggingId = hit.id;
    state.dragOffsetMeters = { x: mx - hit.x, y: my - hit.y };
    renderAll();
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (!state.draggingId) return;
  const room = state.rooms.find((r) => r.id === state.draggingId);
  if (!room) return;

  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = ((e.clientX - rect.left) * scaleX) / state.pxPerMeter;
  const my = ((e.clientY - rect.top) * scaleY) / state.pxPerMeter;

  room.x = Math.max(0, Math.round((mx - state.dragOffsetMeters.x) * 2) / 2);
  room.y = Math.max(0, Math.round((my - state.dragOffsetMeters.y) * 2) / 2);
  renderAll();
});

window.addEventListener("mouseup", () => {
  state.draggingId = null;
});

// --- CONTRÔLES ---
document.getElementById("overlayOpacity").addEventListener("input", (e) => {
  const pct = Number(e.target.value);
  state.overlayOpacity = pct / 100;
  document.getElementById("overlayOpacityVal").textContent = `${pct}%`;
  draw2DPlan();
});

document.getElementById("scaleSlider").addEventListener("input", (e) => {
  state.pxPerMeter = Number(e.target.value);
  document.getElementById("scaleValue").textContent = `${state.pxPerMeter} px/m`;
  draw2DPlan();
});

["ceilingHeight", "paintCoats", "paintCoverage", "tileWastage", "tilePrice", "paintPrice"].forEach(
  (id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      state[id] = parseFloat(e.target.value) || 0;
      rebuild3DScene();
      renderBOQ();
    });
  }
);

document.getElementById("presetSelect").addEventListener("change", (e) => {
  state.rooms = structuredClone(PRESETS[e.target.value]);
  state.selectedId = state.rooms[0].id;
  renderAll();
});

document.getElementById("addRoomBtn").addEventListener("click", () => {
  const idx = state.rooms.length + 1;
  const newRoom = {
    id: `room_${Date.now()}`,
    name: `Pièce ${idx}`,
    x: 2.0,
    y: 2.0,
    w: 3.5,
    d: 3.5,
    openingsSqm: 2.0,
    color: "rgba(241, 245, 249, 0.8)"
  };
  state.rooms.push(newRoom);
  state.selectedId = newRoom.id;
  renderAll();
});

document.getElementById("toggleCutawayBtn").addEventListener("click", (e) => {
  state.cutaway = !state.cutaway;
  e.target.textContent = state.cutaway ? "Mode : Coupe Dollhouse" : "Mode : Murs Complets";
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
    state.bgImage = img;
    draw2DPlan();
  };
  img.src = URL.createObjectURL(file);
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const rows = [
    ["Piece", "Surface_m2", "Carrelage_avec_chute_m2", "Murs_nets_m2", "Peinture_L", "Cout_EUR"]
  ];
  state.rooms.forEach((r) => {
    const b = computeRoomBOQ(r);
    rows.push([
      `"${r.name}"`,
      b.areaSqm.toFixed(2),
      b.tileWithWastageSqm.toFixed(2),
      b.netWallSqm.toFixed(2),
      b.paintLiters.toFixed(2),
      b.roomCost.toFixed(2)
    ]);
  });
  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "villaplan-boq.csv";
  a.click();
  URL.revokeObjectURL(url);
});

function renderAll() {
  draw2DPlan();
  renderRoomEditor();
  rebuild3DScene();
  renderBOQ();
}

renderAll();