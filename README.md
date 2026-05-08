# color-logger

[![CI](https://github.com/Jairedddy/Color-Logger/actions/workflows/ci.yml/badge.svg)](https://github.com/Jairedddy/Color-Logger/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/color-logger.svg)](https://www.npmjs.com/package/color-logger)
[![Node.js Version](https://img.shields.io/node/v/color-logger.svg)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A minimal, colored console logger for Node.js with zero runtime dependencies.

## Features

- Four log levels: `info`, `warn`, `error`, `success`
- ANSI color output per level
- Optional ISO timestamps
- Optional label/prefix per logger instance
- Auto-detects TTY and `NO_COLOR` environment variable
- ESM-first with CJS compatibility
- Zero runtime dependencies

## Requirements

Node.js >= 18

## Installation

```sh
npm install color-logger
```

## Usage

### Default logger (zero config)

```js
import log from 'color-logger';

log.info('Server started on port 3000');
log.warn('Memory usage is high');
log.error('Unhandled exception', { code: 500 });
log.success('Build complete in 1.2s');
```

### Custom logger instance

```js
import { createLogger } from 'color-logger';

const log = createLogger({
  label: 'API',
  timestamp: true,
  colors: true,
});

log.info('Listening on :8080');
log.warn('Rate limit approaching');
log.error('Database connection failed');
log.success('Cache warmed');
```

### Disable colors

```js
const log = createLogger({ colors: false });
log.info('Plain text output');
```

Colors are also automatically disabled when:
- The `NO_COLOR` environment variable is set (any value)
- stdout is not a TTY (e.g. when piping output)

```sh
NO_COLOR=1 node app.js
```

### Multiple independent loggers

```js
const http  = createLogger({ label: 'HTTP'  });
const queue = createLogger({ label: 'QUEUE', timestamp: true });

http.info('GET /health 200');
queue.warn('Consumer lag detected');
```

## API

### `createLogger(options?)`

Returns a logger instance.

| Option      | Type    | Default       | Description                          |
|-------------|---------|---------------|--------------------------------------|
| `label`     | string  | `null`        | Prefix tag shown on every line.      |
| `timestamp` | boolean | `false`       | Prepend an ISO 8601 timestamp.       |
| `colors`    | boolean | auto-detected | Enable or disable ANSI color output. |

### Logger instance methods

All methods accept the same variadic arguments as `console.log`.  
Objects are serialized with `JSON.stringify`.

| Method             | Stream | Color   |
|--------------------|--------|---------|
| `log.info(...)`    | stdout | Cyan    |
| `log.warn(...)`    | stdout | Yellow  |
| `log.error(...)`   | stderr | Red     |
| `log.success(...)` | stdout | Green   |

### Default export

A pre-created logger with all defaults applied, equivalent to `createLogger()`.

```js
import log from 'color-logger';
```

## License

MIT