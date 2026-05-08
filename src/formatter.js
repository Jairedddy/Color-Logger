import { FG, colorize, bold, dim } from './colors.js';

/**
 * Level metadata: display label and ANSI color.
 */
const LEVELS = {
  info:    { badge: 'INFO   ', color: FG.cyan   },
  warn:    { badge: 'WARN   ', color: FG.yellow },
  error:   { badge: 'ERROR  ', color: FG.red    },
  success: { badge: 'SUCCESS', color: FG.green  },
};

/**
 * Return an ISO timestamp string wrapped in dim styling.
 *
 * @param {boolean} colorsEnabled
 * @returns {string}
 */
function buildTimestamp(colorsEnabled) {
  const iso = new Date().toISOString();
  return dim(`[${iso}]`, colorsEnabled);
}

/**
 * Build a formatted log line.
 *
 * @param {object} opts
 * @param {'info'|'warn'|'error'|'success'} opts.level
 * @param {string} opts.message
 * @param {string|null} opts.label     - Optional user-defined prefix
 * @param {boolean} opts.timestamp     - Whether to include a timestamp
 * @param {boolean} opts.colors        - Whether ANSI colors are enabled
 * @returns {string}
 */
function format({ level, message, label, timestamp, colors }) {
  const meta  = LEVELS[level];
  const parts = [];

  if (timestamp) {
    parts.push(buildTimestamp(colors));
  }

  parts.push(bold(colorize(meta.badge, meta.color, colors), colors));

  if (label) {
    parts.push(colorize(`[${label}]`, FG.gray, colors));
  }

  parts.push(message);

  return parts.join(' ');
}

export { format, LEVELS };