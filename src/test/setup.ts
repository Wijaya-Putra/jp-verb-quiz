import '@testing-library/jest-dom/vitest'

// jsdom doesn't implement these, but Radix UI components (Select, Popover, ...) call them -
// stub them out globally rather than per-test-file, since every test that opens one needs this.
if (typeof Element !== 'undefined') {
  Element.prototype.scrollIntoView ??= () => {}
  Element.prototype.hasPointerCapture ??= () => false
  Element.prototype.setPointerCapture ??= () => {}
  Element.prototype.releasePointerCapture ??= () => {}
}
