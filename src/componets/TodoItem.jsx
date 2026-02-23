import React, { useState, memo, useMemo } from "react";

const TodoItem = memo(function TodoItem({ 
  todo, 
  index,
  toggleTodo, 
  editTodo, 
  updatePriority,
  updateDueDate,
  updateCategory,
  updateNotes,
  addSubtask,
  toggleSubtask,
  deleteTodo,
  archiveTodo,
  unarchiveTodo,
  onDragStart,
  onDragOver,
  onDrop,
  bulkMode,
  isSelected,
  toggleSelectTodo,
  showArchived
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isExpanded, setIsExpanded] = useState(false);
  const [subtaskInput, setSubtaskInput] = useState("");
  const [notesInput, setNotesInput] = useState(todo.notes || "");

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      editTodo(todo.id, editText);
      console.log(`Todo with ID ${todo.id} edited to: ${editText}`);
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      addSubtask(todo.id, subtaskInput);
      setSubtaskInput("");
    }
  };

  const subtaskProgress = useMemo(() => {
    if (!todo.subtasks || todo.subtasks.length === 0) return 0;
    const completed = todo.subtasks.filter(st => st.completed).length;
    return Math.round((completed / todo.subtasks.length) * 100);
  }, [todo.subtasks]);

  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();
  
  const priorityColors = {
    high: "#e74c3c",
    medium: "#f39c12",
    low: "#2ecc71"
  };

  const categoryIcons = {
    work: "💼",
    personal: "👤",
    shopping: "🛒",
    health: "💪",
    other: "📌"
  };

  return (
    <div 
      draggable={!bulkMode}
      onDragStart={(e) => !bulkMode && onDragStart(e, index)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, index)}
      style={{
        background: isOverdue ? "#fff5f5" : isSelected ? "#e0e7ff" : "white",
        borderRadius: "12px",
        marginBottom: "1rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "all 0.3s",
        cursor: bulkMode ? "pointer" : "move",
        border: isOverdue ? "2px solid #e74c3c" : isSelected ? "2px solid #667eea" : "2px solid transparent",
        overflow: "hidden"
      }}
      onClick={() => bulkMode && toggleSelectTodo(todo.id)}
    >
      {/* Main Content */}
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0.8rem",
        padding: "1rem"
      }}>
        <div style={{ 
          width: "4px", 
          height: "100%", 
          background: priorityColors[todo.priority],
          borderRadius: "2px",
          alignSelf: "stretch"
        }} />
        
        {bulkMode && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => toggleSelectTodo(todo.id)}
            style={{
              width: "20px",
              height: "20px",
              cursor: "pointer",
              marginTop: "0.2rem"
            }}
          />
        )}
        
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          style={{
            width: "20px",
            height: "20px",
            cursor: "pointer",
            marginTop: "0.2rem"
          }}
        />
        
        <div style={{ flex: 1, minWidth: 0 }}>
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleEdit}
              onKeyDown={handleKeyPress}
              autoFocus
              style={{
                width: "100%",
                padding: "0.5rem",
                fontSize: "1rem",
                border: "2px solid #667eea",
                borderRadius: "5px",
                outline: "none"
              }}
            />
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <div
                  style={{
                    fontSize: "1rem",
                    color: todo.completed ? "#999" : "#333",
                    textDecoration: todo.completed ? "line-through" : "none",
                    cursor: "text",
                    wordBreak: "break-word",
                    fontWeight: "500"
                  }}
                  onDoubleClick={() => !todo.completed && setIsEditing(true)}
                  title="Double-click to edit"
                >
                  {todo.text}
                </div>
                <span style={{ 
                  fontSize: "1.2rem",
                  flexShrink: 0
                }}>
                  {categoryIcons[todo.category] || categoryIcons.other}
                </span>
              </div>

              {/* Subtask Progress */}
              {todo.subtasks && todo.subtasks.length > 0 && (
                <div style={{ marginBottom: "0.5rem" }}>
                  <div style={{ 
                    fontSize: "0.75rem", 
                    color: "#666",
                    marginBottom: "0.2rem"
                  }}>
                    Subtasks: {todo.subtasks.filter(st => st.completed).length}/{todo.subtasks.length}
                  </div>
                  <div style={{
                    width: "100%",
                    height: "4px",
                    background: "#e0e0e0",
                    borderRadius: "2px",
                    overflow: "hidden"
                  }}>
                    <div style={{
                      width: `${subtaskProgress}%`,
                      height: "100%",
                      background: "#667eea",
                      transition: "width 0.3s"
                    }} />
                  </div>
                </div>
              )}

              <div style={{ 
                display: "flex", 
                gap: "0.5rem", 
                marginTop: "0.5rem",
                fontSize: "0.85rem",
                flexWrap: "wrap"
              }}>
                <select
                  value={todo.priority}
                  onChange={(e) => updatePriority(todo.id, e.target.value)}
                  disabled={todo.completed}
                  style={{
                    padding: "0.2rem 0.4rem",
                    fontSize: "0.75rem",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    cursor: todo.completed ? "not-allowed" : "pointer",
                    background: "white",
                    opacity: todo.completed ? 0.5 : 1
                  }}
                >
                  <option value="high">🔴 High</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="low">🟢 Low</option>
                </select>
                
                <select
                  value={todo.category}
                  onChange={(e) => updateCategory(todo.id, e.target.value)}
                  disabled={todo.completed}
                  style={{
                    padding: "0.2rem 0.4rem",
                    fontSize: "0.75rem",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    cursor: todo.completed ? "not-allowed" : "pointer",
                    background: "white",
                    opacity: todo.completed ? 0.5 : 1
                  }}
                >
                  <option value="work">💼 Work</option>
                  <option value="personal">👤 Personal</option>
                  <option value="shopping">🛒 Shopping</option>
                  <option value="health">💪 Health</option>
                  <option value="other">📌 Other</option>
                </select>
                
                <input
                  type="date"
                  value={todo.dueDate || ""}
                  onChange={(e) => updateDueDate(todo.id, e.target.value)}
                  disabled={todo.completed}
                  style={{
                    padding: "0.2rem 0.4rem",
                    fontSize: "0.75rem",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    cursor: todo.completed ? "not-allowed" : "pointer",
                    opacity: todo.completed ? 0.5 : 1,
                    color: isOverdue ? "#e74c3c" : "#666"
                  }}
                />
                
                {isOverdue && (
                  <span style={{ color: "#e74c3c", fontWeight: "bold", fontSize: "0.75rem" }}>
                    ⚠️ Overdue
                  </span>
                )}
              </div>

              {/* Expand/Collapse Button */}
              {!bulkMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded(!isExpanded);
                  }}
                  style={{
                    marginTop: "0.5rem",
                    padding: "0.3rem 0.6rem",
                    fontSize: "0.75rem",
                    background: "none",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    cursor: "pointer",
                    color: "#667eea"
                  }}
                >
                  {isExpanded ? "▲ Less" : "▼ More"}
                </button>
              )}
            </>
          )}
        </div>
        
        {!isEditing && !bulkMode && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", flexShrink: 0 }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
              }}
              disabled={todo.completed}
              style={{
                padding: "0.4rem 0.8rem",
                border: "none",
                borderRadius: "5px",
                cursor: todo.completed ? "not-allowed" : "pointer",
                background: todo.completed ? "#ccc" : "#4facfe",
                color: "white",
                fontSize: "0.85rem",
                opacity: todo.completed ? 0.5 : 1
              }}
            >
              ✏️
            </button>
            
            {showArchived ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  unarchiveTodo(todo.id);
                }}
                style={{
                  padding: "0.4rem 0.8rem",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  background: "#10b981",
                  color: "white",
                  fontSize: "0.85rem"
                }}
              >
                ↩️
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  archiveTodo(todo.id);
                }}
                style={{
                  padding: "0.4rem 0.8rem",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  background: "#f59e0b",
                  color: "white",
                  fontSize: "0.85rem"
                }}
              >
                📦
              </button>
            )}
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
              }}
              style={{
                padding: "0.4rem 0.8rem",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                background: "#ef4444",
                color: "white",
                fontSize: "0.85rem"
              }}
            >
              🗑️
            </button>
          </div>
        )}
      </div>

      {/* Expanded Section */}
      {isExpanded && !bulkMode && (
        <div style={{
          padding: "0 1rem 1rem 1rem",
          borderTop: "1px solid #e0e0e0",
          marginTop: "0.5rem",
          paddingTop: "1rem"
        }}>
          {/* Notes Section */}
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ 
              fontSize: "0.85rem", 
              fontWeight: "600",
              color: "#555",
              display: "block",
              marginBottom: "0.5rem"
            }}>
              📝 Notes
            </label>
            <textarea
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              onBlur={() => updateNotes(todo.id, notesInput)}
              placeholder="Add notes..."
              disabled={todo.completed}
              style={{
                width: "100%",
                padding: "0.6rem",
                fontSize: "0.85rem",
                border: "1px solid #e0e0e0",
                borderRadius: "6px",
                outline: "none",
                minHeight: "60px",
                resize: "vertical",
                fontFamily: "inherit",
                opacity: todo.completed ? 0.6 : 1
              }}
            />
          </div>

          {/* Subtasks Section */}
          <div>
            <label style={{ 
              fontSize: "0.85rem", 
              fontWeight: "600",
              color: "#555",
              display: "block",
              marginBottom: "0.5rem"
            }}>
              ☑️ Subtasks
            </label>
            
            {/* Subtask List */}
            {todo.subtasks && todo.subtasks.map(subtask => (
              <div key={subtask.id} style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.4rem",
                background: "#f9fafb",
                borderRadius: "4px",
                marginBottom: "0.4rem"
              }}>
                <input
                  type="checkbox"
                  checked={subtask.completed}
                  onChange={() => toggleSubtask(todo.id, subtask.id)}
                  disabled={todo.completed}
                  style={{
                    width: "16px",
                    height: "16px",
                    cursor: todo.completed ? "not-allowed" : "pointer"
                  }}
                />
                <span style={{
                  flex: 1,
                  fontSize: "0.85rem",
                  color: subtask.completed ? "#999" : "#333",
                  textDecoration: subtask.completed ? "line-through" : "none"
                }}>
                  {subtask.text}
                </span>
              </div>
            ))}

            {/* Add Subtask */}
            {!todo.completed && (
              <div style={{
                display: "flex",
                gap: "0.5rem",
                marginTop: "0.5rem"
              }}>
                <input
                  type="text"
                  value={subtaskInput}
                  onChange={(e) => setSubtaskInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddSubtask()}
                  placeholder="Add subtask..."
                  style={{
                    flex: 1,
                    padding: "0.5rem",
                    fontSize: "0.85rem",
                    border: "1px solid #e0e0e0",
                    borderRadius: "4px",
                    outline: "none"
                  }}
                />
                <button
                  onClick={handleAddSubtask}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "#667eea",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: "600"
                  }}
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export default TodoItem;