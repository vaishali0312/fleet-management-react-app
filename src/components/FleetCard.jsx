// ...existing code...
import React from "react";

function FleetCard({ fleet, onUpdateDriver, onToggleAvailability, onDelete }) {
  const { id, regNumber, category, driverName, availability } = fleet;
  const imgData = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='140' viewBox='0 0 240 140'>
      <rect width='240' height='140' fill='#e5e7eb'/>
      <g transform='translate(20,30)'>
        <rect x='0' y='20' width='160' height='60' rx='8' fill='#9ca3af'/>
        <circle cx='40' cy='100' r='12' fill='#374151'/>
        <circle cx='120' cy='100' r='12' fill='#374151'/>
      </g>
    </svg>`
  )}`;

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        padding: 12,
        background: "#fff",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
      }}
    >
      <img
        src={imgData}
        alt="vehicle"
        style={{ width: 120, height: 70, objectFit: "cover", borderRadius: 6 }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <strong>{regNumber}</strong>
          <span style={{ color: "#6b7280" }}>{category}</span>
        </div>
        <div style={{ marginTop: 6 }}>Driver: {driverName || "—"}</div>
        <div style={{ marginTop: 6 }}>
          Status:{" "}
          <span style={{ color: availability === "Available" ? "green" : "crimson" }}>
            {availability}
          </span>
        </div>

        <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
          <button onClick={() => onUpdateDriver(id)} style={{ padding: "6px 8px" }}>
            Update Driver
          </button>
          <button onClick={() => onToggleAvailability(id)} style={{ padding: "6px 8px" }}>
            Toggle Availability
          </button>
          <button
            onClick={() => onDelete(id)}
            style={{ padding: "6px 8px", background: "#fee2e2", borderColor: "#fecaca" }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default React.memo(FleetCard);
// ...existing code...