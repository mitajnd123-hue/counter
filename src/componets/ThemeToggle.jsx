import React from "react";

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        padding: "1rem",
        border: "none",
        borderRadius: "50%",
        cursor: "pointer",
        background: theme === "light" 
          ? "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)" 
          : "linear-gradient(135deg, #f39c12 0%, #f1c40f 100%)",
        color: "white",
        fontSize: "1.5rem",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        transition: "all 0.3s",
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}

export default ThemeToggle;
