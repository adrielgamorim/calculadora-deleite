import { defineConfig } from 'vitest/config'

// Firestore security rules tests. They need the emulator: run `npm run test:rules`.
export default defineConfig({
  test: {
    include: ['rules/**/*.emulator.ts'],
    environment: 'node',
    testTimeout: 20000,
    fileParallelism: false,
  },
})
