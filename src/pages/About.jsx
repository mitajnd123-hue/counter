import React from "react";

function About() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "3rem 2rem" }}>
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "3rem",
        boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{
          fontSize: "2.5rem",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "1rem"
        }}>
          📖 About This App
        </h1>
        
        <p style={{ fontSize: "1.1rem", color: "#555", lineHeight: "1.8", marginBottom: "2rem" }}>
          This is a React practice project featuring a fully functional Todo App with modern UI design,
          LocalStorage persistence, theme toggling, and routing capabilities.
        </p>

        <h2 style={{
          fontSize: "1.8rem",
          color: "#667eea",
          marginBottom: "1rem"
        }}>
          ⚡ Features
        </h2>
        
        <ul style={{ listStyle: "none", padding: 0 }}>
          {[
            "Add, complete, and delete todos",
            "Filter todos by status (All, Active, Completed)",
            "LocalStorage persistence",
            "Theme toggle (Light/Dark mode)",
            "Modern gradient UI design",
            "Responsive layout",
            "React Router navigation"
          ].map((feature, index) => (
            <li key={index} style={{
              padding: "1rem",
              marginBottom: "0.5rem",
              background: "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
              borderRadius: "8px",
              fontSize: "1rem"
            }}>
              ✨ {feature}
            </li>
          ))}
        </ul>

        <h2 style={{
          fontSize: "1.8rem",
          color: "#667eea",
          marginTop: "2rem",
          marginBottom: "1rem"
        }}>
          🛠️ Technologies Used
        </h2>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "1rem"
        }}>
          {["React", "React Router", "LocalStorage API", "CSS-in-JS"].map((tech, index) => (
            <div key={index} style={{
              padding: "1.5rem",
              textAlign: "center",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              borderRadius: "10px",
              fontWeight: "bold",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
            }}>
              {tech}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;