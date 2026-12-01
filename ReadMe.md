# VillaPlan 3D & Vendor BOQ

An interactive web prototype that turns 2D villa floor plans into an extruded **3D model** and a live **room-wise Bill of Quantities (BOQ)** for paint and tile vendor billing.

Built for the **Build By Friday** mini-project (luxury villa developer use case).

---

## Key Features

- **2D Floor Plan & Scale Calibration**: Load preset villa layouts (*Villa Serenity*, *The Pavilion*) or upload a custom floor plan image (JPG/PNG/WebP), adjust pixel-to-meter scale, and drag/edit rooms on a `0.5m` snap grid.
- **Real-Time Extruded 3D View (Three.js)**: Extrudes room perimeters and floor slabs dynamically with support for full walls vs. dollhouse cutaway mode and interactive camera orbit.
- **Room-Wise Vendor BOQ & CSV Export**: Calculates net wall surface area (deducting door/window openings), required paint liters (accounting for coats and coverage $\text{m}^2/\text{L}$), tile area (including wastage %), vendor pricing, and a downloadable CSV purchase order.

---

## Project Structure

```text
villaplan-3d-boq/
├── index.html   # Three-panel studio layout (2D Plan, 3D Viewport, Vendor BOQ)
├── styles.css   # Clean architectural UI styling
└── app.js       # 2D canvas editor, Three.js extrusions, BOQ formulas & CSV export