import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

/** Minimal matchMedia stub — every query is false unless overridden per test. */
function installMatchMedia() {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    })),
  });
}
installMatchMedia();

/** jsdom lacks these browser APIs; provide inert, predictable stand-ins. */
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

Object.defineProperty(window, 'IntersectionObserver', { writable: true, configurable: true, value: NoopObserver });
Object.defineProperty(globalThis, 'IntersectionObserver', { writable: true, configurable: true, value: NoopObserver });
Object.defineProperty(window, 'ResizeObserver', { writable: true, configurable: true, value: NoopObserver });
Object.defineProperty(globalThis, 'ResizeObserver', { writable: true, configurable: true, value: NoopObserver });

if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
} else {
  Element.prototype.scrollIntoView = vi.fn();
}
Element.prototype.getBoundingClientRect = function getRect() {
  return {
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 800,
    bottom: 600,
    width: 800,
    height: 600,
    toJSON: () => ({}),
  } as DOMRect;
};

/** A canvas 2D context that records nothing and never throws. */
function makeContextStub(): CanvasRenderingContext2D {
  const gradient = { addColorStop: vi.fn() };
  const target: Record<string, unknown> = {
    createRadialGradient: () => gradient,
    createLinearGradient: () => gradient,
    measureText: () => ({ width: 0 }),
  };
  return new Proxy(target, {
    get(obj, prop: string) {
      if (prop in obj) return obj[prop];
      return () => undefined;
    },
    set(obj, prop: string, value) {
      obj[prop] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
}

HTMLCanvasElement.prototype.getContext = vi.fn(() => makeContextStub()) as unknown as typeof HTMLCanvasElement.prototype.getContext;

// jsdom does not implement PointerEvent; testing-library falls back to Event fine.
// Suppress only the React act-environment banner noise.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
