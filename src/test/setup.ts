import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Mock matchMedia (not implemented in jsdom).
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// react-router v6's data router constructs an internal `new Request(url, { signal })`
// during route navigation. Under Vitest's jsdom environment the global `AbortSignal`
// is not recognized by Node's undici `Request`, which throws
// "Expected signal to be an instance of AbortSignal" as an unhandled rejection
// (observed on Node 24). No real network fetches occur in jsdom tests, so we strip
// the abort signal on the test-only Request constructor so navigation completes
// cleanly. This is a test-environment shim only — production code is untouched.
const OriginalRequest = globalThis.Request;
class TestSafeRequest extends OriginalRequest {
  constructor(input: RequestInfo | URL, init?: RequestInit) {
    super(input, init ? { ...init, signal: undefined } : init);
  }
}
globalThis.Request = TestSafeRequest as unknown as typeof Request;

afterEach(() => {
  cleanup();
  localStorage.clear();
});