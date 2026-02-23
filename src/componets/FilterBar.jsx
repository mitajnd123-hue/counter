import React from "react";

function FilterBar({ filter, setFilter }) {
  const filters = [
    { key: "all", label: "All", icon: "📋" },
    { key: "active", label: "Active", icon: "⚡" },
    { key: "completed", label: "Completed", icon: "✅" }
  ];

  return (
    <div style={{
      display: "flex",
      gap: "1rem",
      justifyContent: "center"
    }}>
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => setFilter(f.key)}
          style={{
            padding: "0.5rem 1.5rem",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            background: filter === f.key 
              ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
              : "#f0f0f0",
            color: filter === f.key ? "white" : "#333",
            fontWeight: filter === f.key ? "bold" : "normal",
            fontSize: "0.9rem",
            transition: "all 0.3s",
            boxShadow: filter === f.key ? "0 2px 4px rgba(0,0,0,0.2)" : "none"
          }}
        >
          {f.icon} {f.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
