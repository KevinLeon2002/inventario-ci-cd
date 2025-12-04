import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock global fetch para evitar errores en componentes que lo usen
globalThis.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ data: [] }),
  })
);

