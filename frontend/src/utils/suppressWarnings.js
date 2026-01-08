// suppressWarnings.js
// Suppress specific console warnings from third-party libraries (ReactFlow)

if (process.env.NODE_ENV === 'development') {
  // Store original console methods
  const originalError = console.error;
  const originalWarn = console.warn;
  const originalLog = console.log;

  // Helper function to check if message should be suppressed
  const shouldSuppress = (message) => {
    const msg = message?.toString() || '';
    return (
      msg.includes('[Violation]') &&
      msg.includes('non-passive event listener') &&
      (msg.includes('touchstart') || msg.includes('touchmove') || msg.includes('scroll-blocking'))
    );
  };

  // Override console.error
  console.error = (...args) => {
    if (shouldSuppress(args[0])) {
      return; // Suppress ReactFlow passive event listener warnings
    }
    originalError.apply(console, args);
  };

  // Override console.warn
  console.warn = (...args) => {
    if (shouldSuppress(args[0])) {
      return; // Suppress ReactFlow passive event listener warnings
    }
    originalWarn.apply(console, args);
  };

  // Override console.log (in case violations are logged here)
  console.log = (...args) => {
    if (shouldSuppress(args[0])) {
      return; // Suppress ReactFlow passive event listener warnings
    }
    originalLog.apply(console, args);
  };
}
