import React, { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("other");
  const [notes, setNotes] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input, priority, dueDate || null, category, notes);
      setInput("");
      setPriority("medium");
      setDueDate("");
      setCategory("other");
      setNotes("");
      setShowAdvanced(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      marginBottom: "2rem"
    }}>
      <div style={{
        display: "flex",
        gap: "1rem",
        marginBottom: "1rem"
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
          style={{
            flex: 1,
            padding: "1rem",
            fontSize: "1rem",
            border: "2px solid #e0e0e0",
            borderRadius: "8px",
            outline: "none",
            transition: "border 0.3s"
          }}
        />
        <button
          type="submit"
          style={{
            padding: "1rem 2rem",
            fontSize: "1rem",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            transition: "all 0.3s"
          }}
        >
          Add
        </button>
      </div>
      
      <div style={{
        display: "flex",
        gap: "1rem",
        alignItems: "center"
      }}>
        <div style={{ flex: 1 }}>
          <label style={{ 
            fontSize: "0.85rem", 
            color: "#666", 
            marginBottom: "0.3rem",
            display: "block"
          }}>
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem",
              fontSize: "0.9rem",
              border: "2px solid #e0e0e0",
              borderRadius: "6px",
              outline: "none",
              cursor: "pointer",
              background: "white"
            }}
          >
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>
        
        <div style={{ flex: 1 }}>
          <label style={{ 
            fontSize: "0.85rem", 
            color: "#666", 
            marginBottom: "0.3rem",
            display: "block"
          }}>
            Due Date
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem",
              fontSize: "0.9rem",
              border: "2px solid #e0e0e0",
              borderRadius: "6px",
              outline: "none",
              cursor: "pointer"
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <label style={{ 
            fontSize: "0.85rem", 
            color: "#666", 
            marginBottom: "0.3rem",
            display: "block"
          }}>
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem",
              fontSize: "0.9rem",
              border: "2px solid #e0e0e0",
              borderRadius: "6px",
              outline: "none",
              cursor: "pointer",
              background: "white"
            }}
          >
            <option value="work">💼 Work</option>
            <option value="personal">👤 Personal</option>
            <option value="shopping">🛒 Shopping</option>
            <option value="health">💪 Health</option>
            <option value="other">📌 Other</option>
          </select>
        </div>
      </div>

      {/* Advanced Options Toggle */}
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        style={{
          marginTop: "0.5rem",
          padding: "0.4rem 1rem",
          fontSize: "0.85rem",
          background: "none",
          border: "1px solid #e0e0e0",
          borderRadius: "6px",
          cursor: "pointer",
          color: "#667eea"
        }}
      >
        {showAdvanced ? "Hide Notes ▲" : "Add Notes ▼"}
      </button>

      {/* Notes Field */}
      {showAdvanced && (
        <div style={{ marginTop: "1rem" }}>
          <label style={{ 
            fontSize: "0.85rem", 
            color: "#666", 
            marginBottom: "0.3rem",
            display: "block"
          }}>
            Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add additional details..."
            style={{
              width: "100%",
              padding: "0.8rem",
              fontSize: "0.9rem",
              border: "2px solid #e0e0e0",
              borderRadius: "6px",
              outline: "none",
              minHeight: "80px",
              resize: "vertical",
              fontFamily: "inherit"
            }}
          />
        </div>
      )}
    </form>
  );
}

export default TodoForm;