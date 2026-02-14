const API_BASE = 'http://localhost:3000/api';

export const api = {
  getTasks: async () => {
    const res = await fetch(`${API_BASE}/tasks`);
    return res.json();
  },

  addTask: async (task) => {
    const res = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
    return res.json();
  },

  updateTask: async (id, updates) => {
    const res = await fetch(`${API_BASE}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return res.json();
  },

  deleteTask: async (id) => {
    await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
  },

  getEvents: async () => {
    const res = await fetch(`${API_BASE}/events`);
    return res.json();
  },

  addEvent: async (event) => {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
    return res.json();
  },

  sendChatMessage: async (message) => {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    return res.json();
  },

  getCrisisAnalysis: async () => {
    const res = await fetch(`${API_BASE}/chat/crisis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    return res.json();
  },

  getSchedule: async () => {
    const res = await fetch(`${API_BASE}/chat/schedule`);
    return res.json();
  }
};
