import { createSlice } from '@reduxjs/toolkit';

export type Task = { id: string; description: string };
type State = { items: Task[] };

const initialState: State = { items: [] };

// Generador de IDs compatible con todos los navegadores
function makeId() {
  try {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    // ignoramos error
  }
  // fallback simple y único
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action: { payload: string }) {
      const description = action.payload.trim();
      if (!description) return;
      state.items.push({ id: makeId(), description });
    },
    removeTask(state, action: { payload: string }) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    clearTasks(state) {
      state.items = [];
    },
  },
});

export const { addTask, removeTask, clearTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
