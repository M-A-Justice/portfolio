import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/unit/setup.ts'],
    clearMocks: true,
    maxWorkers: 2,
    coverage: {
      provider: 'v8',
      include: ['app/**/*.tsx'],
      reporter: ['text', 'html', 'json-summary'],
      thresholds: { perFile: true, statements: 95, lines: 100, functions: 100, branches: 90 },
    },
  },
});
