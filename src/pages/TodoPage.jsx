import React, { useState, useMemo, useCallback, useEffect } from "react";
import TodoForm from "../componets/TodoForm";
import TodoList from "../componets/TodoList";
import FilterBar from "../componets/FilterBar";
import useLocalStorage from "../hooks/useLocalStorage";
import { todoAPI } from "../services/api";

function TodoPage() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [archivedTodos, setArchivedTodos] = useLocalStorage("archivedTodos", []);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deletedTodo, setDeletedTodo] = useState(null);
  const [showUndo, setShowUndo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [useAPI, setUseAPI] = useState(false);
  const [selectedTodos, setSelectedTodos] = useState([]);
  const [showArchived, setShowArchived] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);

  const categories = ["all", "work", "personal", "shopping", "health", "other"];

  // Fetch todos from API on component mount if API mode is enabled
  useEffect(() => {
    if (useAPI && todos.length === 0) {
      fetchTodosFromAPI();
    }
  }, [useAPI]);

  const fetchTodosFromAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedTodos = await todoAPI.fetchTodos();
      setTodos(fetchedTodos);
    } catch (err) {
      setError("Failed to fetch todos. Using local data.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = useCallback(async (text, priority = "medium", dueDate = null, category = "other", notes = "") => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      priority,
      dueDate,
      category,
      notes,
      subtasks: [],
      createdAt: new Date().toISOString()
    };

    if (useAPI) {
      setLoading(true);
      try {
        const addedTodo = await todoAPI.addTodo(newTodo);
        setTodos(prev => [...prev, addedTodo]);
      } catch (err) {
        setError("Failed to add todo to server. Adding locally.");
        setTodos(prev => [...prev, newTodo]);
      } finally {
        setLoading(false);
      }
    } else {
      setTodos(prev => [...prev, newTodo]);
    }
  }, [setTodos, useAPI]);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, [setTodos]);

  const editTodo = useCallback((id, newText) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  }, [setTodos]);

  const updatePriority = useCallback((id, priority) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, priority } : todo
    ));
  }, [setTodos]);

  const updateDueDate = useCallback((id, dueDate) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, dueDate } : todo
    ));
  }, [setTodos]);

  const deleteTodo = useCallback((id) => {
    const todoToDelete = todos.find(todo => todo.id === id);
    if (todoToDelete) {
      setDeletedTodo(todoToDelete);
      setShowUndo(true);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      
      setTimeout(() => {
        setShowUndo(false);
        setDeletedTodo(null);
      }, 5000);
    }
  }, [todos, setTodos]);

  const undoDelete = useCallback(() => {
    if (deletedTodo) {
      setTodos(prev => [...prev, deletedTodo]);
      setDeletedTodo(null);
      setShowUndo(false);
    }
  }, [deletedTodo, setTodos]);

  const reorderTodos = useCallback((startIndex, endIndex) => {
    setTodos(prev => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  }, [setTodos]);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }, [setTodos]);

  const addSubtask = useCallback((todoId, subtaskText) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === todoId) {
        return {
          ...todo,
          subtasks: [...(todo.subtasks || []), { id: Date.now(), text: subtaskText, completed: false }]
        };
      }
      return todo;
    }));
  }, [setTodos]);

  const toggleSubtask = useCallback((todoId, subtaskId) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === todoId) {
        return {
          ...todo,
          subtasks: (todo.subtasks || []).map(st => 
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          )
        };
      }
      return todo;
    }));
  }, [setTodos]);

  const updateNotes = useCallback((id, notes) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, notes } : todo
    ));
  }, [setTodos]);

  const updateCategory = useCallback((id, category) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, category } : todo
    ));
  }, [setTodos]);

  const archiveTodo = useCallback((id) => {
    const todoToArchive = todos.find(todo => todo.id === id);
    if (todoToArchive) {
      setArchivedTodos(prev => [...prev, { ...todoToArchive, archivedAt: new Date().toISOString() }]);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    }
  }, [todos, setTodos, setArchivedTodos]);

  const unarchiveTodo = useCallback((id) => {
    const todoToUnarchive = archivedTodos.find(todo => todo.id === id);
    if (todoToUnarchive) {
      const { archivedAt, ...todo } = todoToUnarchive;
      setTodos(prev => [...prev, todo]);
      setArchivedTodos(prev => prev.filter(todo => todo.id !== id));
    }
  }, [archivedTodos, setTodos, setArchivedTodos]);

  const toggleSelectTodo = useCallback((id) => {
    setSelectedTodos(prev => 
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    );
  }, []);

  const bulkComplete = useCallback(() => {
    setTodos(prev => prev.map(todo =>
      selectedTodos.includes(todo.id) ? { ...todo, completed: true } : todo
    ));
    setSelectedTodos([]);
  }, [selectedTodos, setTodos]);

  const bulkDelete = useCallback(() => {
    if (window.confirm(`Delete ${selectedTodos.length} todos?`)) {
      setTodos(prev => prev.filter(todo => !selectedTodos.includes(todo.id)));
      setSelectedTodos([]);
    }
  }, [selectedTodos, setTodos]);

  const bulkArchive = useCallback(() => {
    const todosToArchive = todos.filter(todo => selectedTodos.includes(todo.id));
    setArchivedTodos(prev => [...prev, ...todosToArchive.map(t => ({ ...t, archivedAt: new Date().toISOString() }))]);
    setTodos(prev => prev.filter(todo => !selectedTodos.includes(todo.id)));
    setSelectedTodos([]);
  }, [selectedTodos, todos, setTodos, setArchivedTodos]);

  const exportTodos = useCallback(() => {
    const dataStr = JSON.stringify({ todos, archivedTodos }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `todos-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [todos, archivedTodos]);

  const importTodos = useCallback((event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.todos) setTodos(data.todos);
          if (data.archivedTodos) setArchivedTodos(data.archivedTodos);
          alert('✅ Todos imported successfully!');
        } catch (err) {
          alert('❌ Invalid file format!');
        }
      };
      reader.readAsText(file);
    }
  }, [setTodos, setArchivedTodos]);

  const filteredAndSearchedTodos = useMemo(() => {
    let result = showArchived ? archivedTodos : todos;
    
    // Apply filter
    if (filter === "active") {
      result = result.filter(todo => !todo.completed);
    } else if (filter === "completed") {
      result = result.filter(todo => todo.completed);
    }
    
    // Apply category filter
    if (categoryFilter !== "all") {
      result = result.filter(todo => todo.category === categoryFilter);
    }
    
    // Apply search
    if (searchQuery.trim()) {
      result = result.filter(todo =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (todo.notes && todo.notes.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return result;
  }, [todos, archivedTodos, filter, searchQuery, categoryFilter, showArchived]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
    overdue: todos.filter(t => {
      if (!t.dueDate || t.completed) return false;
      return new Date(t.dueDate) < new Date();
    }).length
  }), [todos]);

  const completionPercentage = useMemo(() => 
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0,
    [stats.total, stats.completed]
  );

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
          marginBottom: "1rem",
          textAlign: "center"
        }}>
          📝 Todo App Pro
        </h1>

        {/* Action Buttons */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.5rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap"
        }}>
          <button
            onClick={() => setBulkMode(!bulkMode)}
            style={{
              padding: "0.5rem 1rem",
              background: bulkMode ? "#667eea" : "#f0f0f0",
              color: bulkMode ? "white" : "#333",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontWeight: "600"
            }}
          >
            {bulkMode ? "✓ Bulk Mode" : "☐ Bulk Select"}
          </button>
          <button
            onClick={() => setShowArchived(!showArchived)}
            style={{
              padding: "0.5rem 1rem",
              background: showArchived ? "#667eea" : "#f0f0f0",
              color: showArchived ? "white" : "#333",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontWeight: "600"
            }}
          >
            {showArchived ? "📦 Archived" : "📋 Active"}
          </button>
          <button
            onClick={exportTodos}
            style={{
              padding: "0.5rem 1rem",
              background: "#10b981",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.85rem",
              fontWeight: "600"
            }}
          >
            📤 Export
          </button>
          <label style={{
            padding: "0.5rem 1rem",
            background: "#f59e0b",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "0.85rem",
            fontWeight: "600"
          }}>
            📥 Import
            <input
              type="file"
              accept=".json"
              onChange={importTodos}
              style={{ display: "none" }}
            />
          </label>
        </div>

        {/* Bulk Actions */}
        {bulkMode && selectedTodos.length > 0 && (
          <div style={{
            background: "#667eea",
            color: "white",
            padding: "1rem",
            borderRadius: "10px",
            marginBottom: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem"
          }}>
            <span style={{ fontWeight: "bold" }}>Selected: {selectedTodos.length}</span>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={bulkComplete}
                style={{
                  padding: "0.5rem 1rem",
                  background: "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.85rem"
                }}
              >
                ✓ Complete
              </button>
              <button
                onClick={bulkArchive}
                style={{
                  padding: "0.5rem 1rem",
                  background: "#f59e0b",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.85rem"
                }}
              >
                📦 Archive
              </button>
              <button
                onClick={bulkDelete}
                style={{
                  padding: "0.5rem 1rem",
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.85rem"
                }}
              >
                🗑️ Delete
              </button>
              <button
                onClick={() => setSelectedTodos([])}
                style={{
                  padding: "0.5rem 1rem",
                  background: "#6b7280",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.85rem"
                }}
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* API Mode Toggle */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "1.5rem",
          padding: "1rem",
          background: "#f8f9fa",
          borderRadius: "10px"
        }}>
          <label style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "0.5rem",
            cursor: "pointer",
            fontSize: "0.95rem",
            fontWeight: "600",
            color: "#2c3e50"
          }}>
            <input 
              type="checkbox" 
              checked={useAPI} 
              onChange={(e) => setUseAPI(e.target.checked)}
              style={{ width: "18px", height: "18px", cursor: "pointer" }}
            />
            🌐 Use API Mode (JSONPlaceholder)
          </label>
          {useAPI && todos.length === 0 && (
            <button
              onClick={fetchTodosFromAPI}
              disabled={loading}
              style={{
                padding: "0.5rem 1rem",
                background: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "0.9rem",
                fontWeight: "600",
                opacity: loading ? 0.6 : 1
              }}
            >
              {loading ? "Loading..." : "📥 Fetch Todos"}
            </button>
          )}
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div style={{
            textAlign: "center",
            padding: "1rem",
            marginBottom: "1rem",
            background: "#e0e7ff",
            borderRadius: "10px",
            color: "#667eea",
            fontWeight: "600"
          }}>
            ⏳ Loading...
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div style={{
            padding: "1rem",
            marginBottom: "1rem",
            background: "#fee",
            border: "1px solid #fcc",
            borderRadius: "10px",
            color: "#c33",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}>
            <span>⚠️ {error}</span>
            <button
              onClick={() => setError(null)}
              style={{
                background: "none",
                border: "none",
                color: "#c33",
                cursor: "pointer",
                fontSize: "1.2rem",
                padding: "0.25rem"
              }}
            >
              ✕
            </button>
          </div>
        )}

        <div style={{
          marginBottom: "2rem"
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-around",
            marginBottom: "1rem",
            padding: "1rem",
            background: "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
            borderRadius: "10px"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#667eea" }}>{stats.total}</div>
              <div style={{ fontSize: "0.9rem", color: "#666" }}>Total</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#4facfe" }}>{stats.active}</div>
              <div style={{ fontSize: "0.9rem", color: "#666" }}>Active</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#2ecc71" }}>{stats.completed}</div>
              <div style={{ fontSize: "0.9rem", color: "#666" }}>Completed</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#e74c3c" }}>{stats.overdue}</div>
              <div style={{ fontSize: "0.9rem", color: "#666" }}>Overdue</div>
            </div>
          </div>
          
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginBottom: "0.5rem"
            }}>
              <span style={{ fontSize: "0.9rem", color: "#666", fontWeight: "bold" }}>Progress</span>
              <span style={{ fontSize: "0.9rem", color: "#667eea", fontWeight: "bold" }}>{completionPercentage}%</span>
            </div>
            <div style={{
              width: "100%",
              height: "10px",
              background: "#e0e0e0",
              borderRadius: "10px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${completionPercentage}%`,
                height: "100%",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                transition: "width 0.3s ease"
              }} />
            </div>
          </div>
        </div>

        <TodoForm addTodo={addTodo} />
        
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Search todos..."
            style={{
              width: "100%",
              padding: "0.8rem",
              fontSize: "1rem",
              border: "2px solid #e0e0e0",
              borderRadius: "8px",
              outline: "none",
              transition: "border 0.3s"
            }}
          />
        </div>

        {/* Category Filter */}
        <div style={{
          display: "flex",
          gap: "0.5rem",
          marginBottom: "1rem",
          overflowX: "auto",
          padding: "0.5rem 0"
        }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              style={{
                padding: "0.5rem 1rem",
                background: categoryFilter === cat ? "#667eea" : "#f0f0f0",
                color: categoryFilter === cat ? "white" : "#333",
                border: "none",
                borderRadius: "20px",
                cursor: "pointer",
                fontSize: "0.85rem",
                fontWeight: "600",
                whiteSpace: "nowrap",
                textTransform: "capitalize"
              }}
            >
              {cat === "all" ? "🌐 All" : 
               cat === "work" ? "💼 Work" :
               cat === "personal" ? "👤 Personal" :
               cat === "shopping" ? "🛒 Shopping" :
               cat === "health" ? "💪 Health" : "📌 Other"}
            </button>
          ))}
        </div>
        
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "1rem"
        }}>
          <FilterBar filter={filter} setFilter={setFilter} />
          {stats.completed > 0 && (
            <button
              onClick={clearCompleted}
              style={{
                padding: "0.5rem 1.5rem",
                border: "none",
                borderRadius: "20px",
                cursor: "pointer",
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                color: "white",
                fontWeight: "bold",
                fontSize: "0.9rem",
                transition: "all 0.3s",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
              }}
            >
              🗑️ Clear Completed
            </button>
          )}
        </div>
        
        {showUndo && (
          <div style={{
            position: "fixed",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#333",
            color: "white",
            padding: "1rem 2rem",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            zIndex: 1000,
            animation: "slideUp 0.3s ease"
          }}>
            <span>Todo deleted</span>
            <button
              onClick={undoDelete}
              style={{
                padding: "0.5rem 1rem",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                background: "#4facfe",
                color: "white",
                fontWeight: "bold"
              }}
            >
              ↶ Undo
            </button>
          </div>
        )}
        
        <TodoList
          todos={filteredAndSearchedTodos}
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
          reorderTodos={reorderTodos}
          bulkMode={bulkMode}
          selectedTodos={selectedTodos}
          toggleSelectTodo={toggleSelectTodo}
          showArchived={showArchived}
        />
      </div>
    </div>
  );
}

export default TodoPage;