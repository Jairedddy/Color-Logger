const RESET  = '\x1b[0m';
const BOLD   = '\x1b[1m';
const DIM    = '\x1b[2m';

const FG = {
  cyan:   '\x1b[36m',
  yellow: '\x1b[33m',
  red:    '\x1b[31m',
  green:  '\x1b[32m',
  white:  '\x1b[37m',
  gray:   '\x1b[90m',
};

/**
 * Wrap a string in an ANSI color + reset sequence.
 * When enabled is false the string is returned unchanged.
 *
 * @param {string} str
 * @param {string} ansiCode  - One of the FG values above
 * @param {boolean} enabled
 * @returns {string}
 */
function colorize(str, ansiCode, enabled) {
  if (!enabled) return str;
  return `${ansiCode}${str}${RESET}`;
}

/**
 * Wrap a string in bold.
 *
 * @param {string} str
 * @param {boolean} enabled
 * @returns {string}
 */
function bold(str, enabled) {
  if (!enabled) return str;
  return `${BOLD}${str}${RESET}`;
}

/**
 * Wrap a string in dim/muted styling.
 *
 * @param {string} str
 * @param {boolean} enabled
 * @returns {string}
 */
function dim(str, enabled) {
  if (!enabled) return str;
  return `${DIM}${str}${RESET}`;
}

export { FG, colorize, bold, dim };