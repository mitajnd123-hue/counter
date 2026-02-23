// API Service for Todos
// Using JSONPlaceholder as a mock API

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

// Simulate delay for better UX demonstration
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const todoAPI = {
  // Fetch all todos
  async fetchTodos() {
    try {
      await delay(800); // Simulate network delay
      const response = await fetch(`${API_BASE_URL}/todos?_limit=10`);
      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }
      const data = await response.json();
      
      // Transform API data to our format
      return data.map(todo => ({
        id: todo.id,
        text: todo.title,
        completed: todo.completed,
        priority: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)],
        dueDate: null,
        createdAt: new Date().toISOString()
      }));
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  },

  // Add a new todo
  async addTodo(todoData) {
    try {
      await delay(500);
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: todoData.text,
          completed: false,
          userId: 1
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to add todo');
      }
      
      const data = await response.json();
      
      // Return todo in our format
      return {
        id: data.id || Date.now(),
        text: todoData.text,
        completed: false,
        priority: todoData.priority || 'medium',
        dueDate: todoData.dueDate || null,
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error adding todo:', error);
      throw error;
    }
  },

  // Update todo
  async updateTodo(id, updates) {
    try {
      await delay(400);
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates)
      });
      
      if (!response.ok) {
        throw new Error('Failed to update todo');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  },

  // Delete todo
  async deleteTodo(id) {
    try {
      await delay(400);
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }
};
