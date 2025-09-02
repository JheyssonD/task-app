import { describe, expect, it, test } from 'vitest';
import reducer, { addTask, removeTask, clearTasks } from '../tasksSlice';

describe('tasksSlice', () => {
  it('no agrega vacío', () => {
    const state = reducer(undefined, addTask('   '));
    expect(state.items).toHaveLength(0);
  });

  it('agrega válido', () => {
    const state = reducer(undefined, addTask('Hola'));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].description).toBe('Hola');
  });

  it('elimina por id', () => {
    let state = reducer(undefined, addTask('A'));
    const id = state.items[0].id;
    state = reducer(state, removeTask(id));
    expect(state.items).toHaveLength(0);
  });

  it('clearTasks vacía la lista', () => {
    let state = reducer(undefined, addTask('A'));
    state = reducer(state, clearTasks());
    expect(state.items).toHaveLength(0);
  });
});

test('removeTask con id inexistente no cambia el estado', () => {
  let state = reducer(undefined, addTask('A'));
  const initial = state.items.slice();
  state = reducer(state, removeTask('id-que-no-existe'));
  expect(state.items).toEqual(initial);
});