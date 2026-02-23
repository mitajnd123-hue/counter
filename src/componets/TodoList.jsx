import React, { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({ 
  todos, 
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
  reorderTodos,
  bulkMode,
  selectedTodos,
  toggleSelectTodo,
  showArchived
}) {
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (e, index) => {
    console.log("Drag started for index:", index);
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      reorderTodos(draggedIndex, dropIndex);
    }
    setDraggedIndex(null);
  };

  if (todos.length === 0) {
    return (
      <div style={{
        textAlign: "center",
        padding: "3rem",
        color: "#999",
        fontSize: "1.2rem"
      }}>
        📭 No todos found. {todos.length === 0 ? "Add one above!" : "Try different filters!"}
      </div>
    );
  }

  return (
    <div>
      <div style={{ 
        fontSize: "0.85rem", 
        color: "#999", 
        marginBottom: "0.5rem",
        textAlign: "center"
      }}>
        💡 Drag and drop to reorder • Double-click to edit
      </div>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
          updatePriority={updatePriority}
          updateDueDate={updateDueDate}
          updateCategory={updateCategory}
          updateNotes={updateNotes}
          addSubtask={addSubtask}
          toggleSubtask={toggleSubtask}
          deleteTodo={deleteTodo}
          archiveTodo={archiveTodo}
          unarchiveTodo={unarchiveTodo}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          bulkMode={bulkMode}
          isSelected={selectedTodos?.includes(todo.id)}
          toggleSelectTodo={toggleSelectTodo}
          showArchived={showArchived}
        />
      ))}
    </div>
  );
}

export default TodoList;