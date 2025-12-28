// ...existing code...
import React, { useState, useCallback } from "react";
import FleetCard from "../components/FleetCard";

function Admin() {
  const initialForm = {
    regNumber: "",
    category: "Auto",
    driverName: "",
    availability: "Available",
  };

  const [form, setForm] = useState(initialForm);
  const [fleets, setFleets] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.regNumber.trim()) newErrors.regNumber = "Required";
    if (!form.category.trim()) newErrors.category = "Required";
    if (!form.driverName.trim()) newErrors.driverName = "Required";
    if (!form.availability.trim()) newErrors.availability = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddFleet = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const newFleet = {
      id: Date.now(),
      regNumber: form.regNumber.trim(),
      category: form.category,
      driverName: form.driverName.trim(),
      availability: form.availability,
    };
    setFleets((prev) => [newFleet, ...prev]);
    setForm(initialForm);
  };

  // Handlers wrapped with useCallback for stable refs (prevent unnecessary FleetCard re-renders)
  const handleUpdateDriver = useCallback(
    (id) => {
      const f = fleets.find((x) => x.id === id);
      if (!f) return;
      const name = prompt("Enter new driver name", f.driverName || "");
      if (name === null) return; // cancelled
      const trimmed = String(name).trim();
      if (!trimmed) {
        alert("Driver name cannot be empty.");
        return;
      }
      setFleets((prev) => prev.map((x) => (x.id === id ? { ...x, driverName: trimmed } : x)));
    },
    [fleets]
  );

  const handleToggleAvailability = useCallback((id) => {
    setFleets((prev) =>
      prev.map((x) =>
        x.id === id ? { ...x, availability: x.availability === "Available" ? "Unavailable" : "Available" } : x
      )
    );
  }, []);

  const handleDelete = useCallback((id) => {
    const ok = confirm("Are you sure you want to delete this vehicle?");
    if (!ok) return;
    setFleets((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    background: "#f3f4f6",
  };
  const navStyle = {
    padding: "12px 20px",
    background: "#111827",
    color: "#fff",
    fontSize: 18,
    fontWeight: 600,
  };
  const layoutStyle = {
    display: "flex",
    gap: 20,
    padding: 20,
    alignItems: "flex-start",
  };
  const sidebarStyle = {
    width: 320,
    padding: 16,
    border: "1px solid #e5e7eb",
    borderRadius: 6,
    background: "#fff",
  };
  const mainStyle = {
    flex: 1,
    padding: 16,
    border: "1px solid #e5e7eb",
    borderRadius: 6,
    background: "#fff",
  };
  const fieldStyle = { display: "block", marginBottom: 10, width: "100%", padding: 8, boxSizing: "border-box" };
  const errorStyle = { color: "crimson", fontSize: 12, marginTop: 4 };

  return (
    <div style={containerStyle}>
      <nav style={navStyle}>Admin Dashboard</nav>

      <div style={layoutStyle}>
        <aside style={sidebarStyle}>
          <h3>Add Fleet</h3>
          <form onSubmit={handleAddFleet} noValidate>
            <label>
              Vehicle Registration Number
              <input
                style={fieldStyle}
                name="regNumber"
                value={form.regNumber}
                onChange={handleChange}
                type="text"
                placeholder="e.g. MH12AB1234"
              />
              {errors.regNumber && <div style={errorStyle}>{errors.regNumber}</div>}
            </label>

            <label>
              Category
              <select style={fieldStyle} name="category" value={form.category} onChange={handleChange}>
                <option value="Auto">Auto</option>
                <option value="Car">Car</option>
                <option value="Truck">Truck</option>
                <option value="Bus">Bus</option>
              </select>
              {errors.category && <div style={errorStyle}>{errors.category}</div>}
            </label>

            <label>
              Driver Name
              <input
                style={fieldStyle}
                name="driverName"
                value={form.driverName}
                onChange={handleChange}
                type="text"
                placeholder="Driver full name"
              />
              {errors.driverName && <div style={errorStyle}>{errors.driverName}</div>}
            </label>

            <label>
              Availability Status
              <select style={fieldStyle} name="availability" value={form.availability} onChange={handleChange}>
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </select>
              {errors.availability && <div style={errorStyle}>{errors.availability}</div>}
            </label>

            <button type="submit" style={{ padding: "8px 12px", marginTop: 8 }}>
              Add Fleet
            </button>
          </form>
        </aside>

        <main style={mainStyle}>
          <h3>Fleet List ({fleets.length})</h3>
          {fleets.length === 0 ? (
            <p>No fleet added yet.</p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
                marginTop: 12,
              }}
            >
              {fleets.map((f) => (
                <FleetCard
                  key={f.id}
                  fleet={f}
                  onUpdateDriver={handleUpdateDriver}
                  onToggleAvailability={handleToggleAvailability}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Admin;
// ...existing code...