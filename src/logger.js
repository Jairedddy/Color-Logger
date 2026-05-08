import { format } from './formatter.js';

/**
 * Determine whether ANSI colors should be enabled.
 * Respects the NO_COLOR env variable and TTY detection.
 *
 * @param {boolean|undefined} userPreference  - Explicit override from options
 * @returns {boolean}
 */
function resolveColorSupport(userPreference) {
  // Explicit programmatic override always wins.
  if (typeof userPreference === 'boolean') return userPreference;

  // Honour the NO_COLOR spec: https://no-color.org/
  if (process.env.NO_COLOR !== undefined) return false;

  // Fall back to TTY detection.
  return process.stdout.isTTY === true;
}

/**
 * Create a configured logger instance.
 *
 * @param {object}  [options={}]
 * @param {string}  [options.label]      - A prefix tag shown on every line.
 * @param {boolean} [options.timestamp]  - Prepend ISO timestamp. Default: false.
 * @param {boolean} [options.colors]     - Enable/disable ANSI colors.
 *                                         Auto-detected from TTY/NO_COLOR if omitted.
 * @returns {{ info, warn, error, success }}
 */
function createLogger(options = {}) {
  const {
    label     = null,
    timestamp = false,
    colors    = undefined,
  } = options;

  const colorsEnabled = resolveColorSupport(colors);

  /**
   * Write a formatted message to the appropriate stream.
   *
   * @param {'info'|'warn'|'error'|'success'} level
   * @param {...unknown} args  - Same variadic args as console.log
   */
  function write(level, ...args) {
    // Join multiple args the same way console.log does.
    const message = args
      .map(a => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)))
      .join(' ');

    const line = format({ level, message, label, timestamp, colors: colorsEnabled });

    if (level === 'error') {
      process.stderr.write(line + '\n');
    } else {
      process.stdout.write(line + '\n');
    }
  }

  return {
    info:    (...args) => write('info',    ...args),
    warn:    (...args) => write('warn',    ...args),
    error:   (...args) => write('error',   ...args),
    success: (...args) => write('success', ...args),
  };
}

export { createLogger };