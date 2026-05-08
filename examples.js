import log from 'color-logger';

// Single object
log.info({ method: 'POST', path: '/login', ip: '203.0.113.5' });

// String + object
log.warn('Request failed', { status: 429, retryAfter: 60 });

// Multiple strings
log.info('User', 'alice', 'logged in from', '203.0.113.5');

// Mix of types
log.error('Unexpected value', 42, true, null);

// A deeply nested object
log.info('Config loaded', {
  server: { host: 'localhost', port: 8080 },
  database: { host: 'db.internal', port: 5432 },
});