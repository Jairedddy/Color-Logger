import { readFileSync, writeFileSync } from 'node:fs';

const cjs = `
'use strict';

const RESET  = '\\x1b[0m';
const BOLD   = '\\x1b[1m';
const DIM    = '\\x1b[2m';

const FG = {
  cyan:   '\\x1b[36m',
  yellow: '\\x1b[33m',
  red:    '\\x1b[31m',
  green:  '\\x1b[32m',
  white:  '\\x1b[37m',
  gray:   '\\x1b[90m',
};

function colorize(str, ansiCode, enabled) {
  if (!enabled) return str;
  return \`\${ansiCode}\${str}\${RESET}\`;
}

function bold(str, enabled) {
  if (!enabled) return str;
  return \`\${BOLD}\${str}\${RESET}\`;
}

function dim(str, enabled) {
  if (!enabled) return str;
  return \`\${DIM}\${str}\${RESET}\`;
}

const LEVELS = {
  info:    { badge: 'INFO   ', color: FG.cyan   },
  warn:    { badge: 'WARN   ', color: FG.yellow },
  error:   { badge: 'ERROR  ', color: FG.red    },
  success: { badge: 'SUCCESS', color: FG.green  },
};

function buildTimestamp(colorsEnabled) {
  const iso = new Date().toISOString();
  return dim(\`[\${iso}]\`, colorsEnabled);
}

function format({ level, message, label, timestamp, colors }) {
  const meta  = LEVELS[level];
  const parts = [];

  if (timestamp) {
    parts.push(buildTimestamp(colors));
  }

  parts.push(bold(colorize(meta.badge, meta.color, colors), colors));

  if (label) {
    parts.push(colorize(\`[\${label}]\`, FG.gray, colors));
  }

  parts.push(message);

  return parts.join(' ');
}

function resolveColorSupport(userPreference) {
  if (typeof userPreference === 'boolean') return userPreference;
  if (process.env.NO_COLOR !== undefined) return false;
  return process.stdout.isTTY === true;
}

function createLogger(options = {}) {
  const {
    label     = null,
    timestamp = false,
    colors    = undefined,
  } = options;

  const colorsEnabled = resolveColorSupport(colors);

  function write(level, ...args) {
    const message = args
      .map(a => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)))
      .join(' ');

    const line = format({ level, message, label, timestamp, colors: colorsEnabled });

    if (level === 'error') {
      process.stderr.write(line + '\\n');
    } else {
      process.stdout.write(line + '\\n');
    }
  }

  return {
    info:    (...args) => write('info',    ...args),
    warn:    (...args) => write('warn',    ...args),
    error:   (...args) => write('error',   ...args),
    success: (...args) => write('success', ...args),
  };
}

const defaultLogger = createLogger();

module.exports = defaultLogger;
module.exports.createLogger = createLogger;
module.exports.default = defaultLogger;
`.trimStart();

writeFileSync('index.cjs', cjs, 'utf8');
console.log('Built index.cjs');