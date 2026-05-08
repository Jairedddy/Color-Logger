import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createLogger } from '../src/logger.js';

// Capture stdout and stderr writes for assertions.
function captureStreams() {
  const captured = { out: [], err: [] };

  const origOut = process.stdout.write.bind(process.stdout);
  const origErr = process.stderr.write.bind(process.stderr);

  process.stdout.write = (chunk) => { captured.out.push(String(chunk)); return true; };
  process.stderr.write = (chunk) => { captured.err.push(String(chunk)); return true; };

  function restore() {
    process.stdout.write = origOut;
    process.stderr.write = origErr;
  }

  return { captured, restore };
}

describe('createLogger()', () => {
  let capture, restore;

  beforeEach(() => {
    ({ captured: capture, restore } = captureStreams());
  });

  afterEach(() => {
    restore();
  });

  it('writes info to stdout', () => {
    const log = createLogger({ colors: false });
    log.info('hello info');
    assert.ok(capture.out.some(l => l.includes('hello info')));
    assert.equal(capture.err.length, 0);
  });

  it('writes warn to stdout', () => {
    const log = createLogger({ colors: false });
    log.warn('careful');
    assert.ok(capture.out.some(l => l.includes('careful')));
  });

  it('writes error to stderr', () => {
    const log = createLogger({ colors: false });
    log.error('something broke');
    assert.equal(capture.out.length, 0);
    assert.ok(capture.err.some(l => l.includes('something broke')));
  });

  it('writes success to stdout', () => {
    const log = createLogger({ colors: false });
    log.success('done');
    assert.ok(capture.out.some(l => l.includes('done')));
  });

  it('includes label in output when set', () => {
    const log = createLogger({ colors: false, label: 'Worker' });
    log.info('started');
    assert.ok(capture.out.some(l => l.includes('[Worker]')));
  });

  it('includes timestamp in output when enabled', () => {
    const log = createLogger({ colors: false, timestamp: true });
    log.info('tick');
    assert.ok(capture.out.some(l => /\d{4}-\d{2}-\d{2}T/.test(l)));
  });

  it('serializes objects with JSON.stringify', () => {
    const log = createLogger({ colors: false });
    log.info({ key: 'value' });
    assert.ok(capture.out.some(l => l.includes('"key"')));
  });

  it('joins multiple arguments', () => {
    const log = createLogger({ colors: false });
    log.info('a', 'b', 'c');
    assert.ok(capture.out.some(l => l.includes('a b c')));
  });

  it('each call ends with a newline', () => {
    const log = createLogger({ colors: false });
    log.info('line');
    assert.ok(capture.out[0].endsWith('\n'));
  });

  it('two loggers with different labels are independent', () => {
    const a = createLogger({ colors: false, label: 'A' });
    const b = createLogger({ colors: false, label: 'B' });
    a.info('from a');
    b.info('from b');
    assert.ok(capture.out.some(l => l.includes('[A]') && l.includes('from a')));
    assert.ok(capture.out.some(l => l.includes('[B]') && l.includes('from b')));
  });
});