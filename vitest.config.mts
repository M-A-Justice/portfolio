import { defineConfig } from 'vitest/config';

// Deployment builds inherit production mode; component tests require React's test/dev APIs.
// This only changes the Vitest process, not the subsequent Next.js build.
process.env.NODE_ENV = 'test';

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
