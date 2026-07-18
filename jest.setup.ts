import '@testing-library/jest-dom'
afterEach(() => jest.clearAllMocks());
jest.mock('isomorphic-dompurify', () => ({ sanitize: (str) => str }));
