import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  dir: './',
})

const config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  collectCoverage: true,
  collectCoverageFrom: [
    'src/app/actions/**/*.{ts,tsx}',
    'src/lib/**/*.{ts,tsx}',
    'src/components/user-provider.tsx',
    'src/app/dashboard/coach/**/*.{ts,tsx}',
    '!src/components/ui/**',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
}

export default createJestConfig(config)
