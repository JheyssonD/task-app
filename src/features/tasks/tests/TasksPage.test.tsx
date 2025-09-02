import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../../test/test-utils';
import TasksPage from '../TasksPage';
import { describe, it, expect, test } from 'vitest';

describe('TasksPage', () => {
  it('render inicial con "No tasks yet"', () => {
    renderWithProviders(<TasksPage />, { route: '/tasks' });
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
  });

  it('abre modal y muestra error al guardar vacío', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TasksPage />, { route: '/tasks' });

    await user.click(screen.getByRole('button', { name: /new/i }));
    await user.click(screen.getByRole('button', { name: /add/i }));

    expect(screen.getByText(/the task name is required/i)).toBeInTheDocument();
  });

  it('agrega tarea válida y cierra modal', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TasksPage />);

    await user.click(screen.getByRole('button', { name: /new/i }));

    const input = screen.getByLabelText(/new task name/i);
    await user.type(input, 'Mi tarea');

    await user.click(screen.getByRole('button', { name: /add/i }));

    // modal cerrado -> el botón Add ya no está
    expect(screen.queryByRole('button', { name: /add/i })).not.toBeInTheDocument();
    // tarea en la lista
    expect(screen.getByText('Mi tarea')).toBeInTheDocument();
  });
});

test('ENTER agrega y cierra el modal', async () => {
  const user = userEvent.setup();
  renderWithProviders(<TasksPage />);

  await user.click(screen.getByRole('button', { name: /new/i }));
  const input = screen.getByLabelText(/new task name/i);

  await user.type(input, 'Desde Enter{enter}');
  expect(screen.queryByRole('button', { name: /add/i })).not.toBeInTheDocument();
  expect(screen.getByText('Desde Enter')).toBeInTheDocument();
});

test('ESC cierra el modal sin agregar', async () => {
  const user = userEvent.setup();
  renderWithProviders(<TasksPage />);

  await user.click(screen.getByRole('button', { name: /new/i }));
  const input = screen.getByLabelText(/new task name/i);

  await user.type(input, 'algo');
  await user.keyboard('{Escape}');

  expect(screen.queryByRole('button', { name: /add/i })).not.toBeInTheDocument();
  expect(screen.queryByText('algo')).not.toBeInTheDocument();
});