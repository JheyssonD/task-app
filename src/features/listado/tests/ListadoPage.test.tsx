import { fireEvent, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, test, vi } from 'vitest';
import { renderWithProviders } from '../../../test/test-utils';
import ListadoPage from '../ListadoPage';

describe('ListadoPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('muestra Loading centrado al inicio', () => {
    // no mock aún → componente en estado inicial muestra Loading
    renderWithProviders(<ListadoPage />, { route: '/list' });
    expect(screen.getByText(/loading…/i)).toBeInTheDocument();
  });

  it('muestra lista cuando fetch es exitoso', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [{ id: '1', name: 'Elemento 1' }],
    } as any);

    renderWithProviders(<ListadoPage />, { route: '/list' });

    await waitFor(() => {
      expect(screen.getByText('Elemento 1')).toBeInTheDocument();
    });
  });

  it('muestra error cuando fetch falla', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as any);

    renderWithProviders(<ListadoPage />, { route: '/list' });

    await waitFor(() => {
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument();
    });
  });
});

test('cuando carga imagen falla, se muestran iniciales', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => [{ id: '1', name: 'Eileen Blick', avatar: 'http://bad.url/img.png' }],
  } as any);

  renderWithProviders(<ListadoPage />);

  const img = await screen.findByRole('img', { hidden: true }); // el avatar
  // Simula fallo de carga:
  fireEvent.error(img);

  // Iniciales EB deberían aparecer
  await waitFor(() => {
    expect(screen.getByText('EB')).toBeInTheDocument();
  });
});