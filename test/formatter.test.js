import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { format } from '../src/formatter.js';

const base = { level: 'info', message: 'hello', label: null, timestamp: false, colors: false };

describe('format()', () => {
  it('includes the level badge', () => {
    const out = format({ ...base, level: 'info' });
    assert.ok(out.includes('INFO'));
  });

  it('includes the message', () => {
    const out = format({ ...base, message: 'test message' });
    assert.ok(out.includes('test message'));
  });

  it('includes the label when provided', () => {
    const out = format({ ...base, label: 'MyApp' });
    assert.ok(out.includes('[MyApp]'));
  });

  it('does not include a label segment when label is null', () => {
    const out = format({ ...base, label: null });
    assert.ok(!out.includes('['));
  });

  it('includes a timestamp when enabled', () => {
    const out = format({ ...base, timestamp: true });
    // ISO timestamps contain a T and a Z
    assert.match(out, /\d{4}-\d{2}-\d{2}T/);
  });

  it('does not include a timestamp when disabled', () => {
    const out = format({ ...base, timestamp: false });
    assert.doesNotMatch(out, /\d{4}-\d{2}-\d{2}T/);
  });

  it('formats all four levels without throwing', () => {
    for (const level of ['info', 'warn', 'error', 'success']) {
      assert.doesNotThrow(() => format({ ...base, level }));
    }
  });

  it('includes ANSI codes when colors are enabled', () => {
    const out = format({ ...base, colors: true });
    assert.ok(out.includes('\x1b['));
  });

  it('produces plain text when colors are disabled', () => {
    const out = format({ ...base, colors: false });
    assert.ok(!out.includes('\x1b['));
  });

  it('includes label and timestamp together correctly', () => {
    const out = format({ ...base, label: 'Svc', timestamp: true });
    assert.match(out, /\d{4}-\d{2}-\d{2}T/);
    assert.ok(out.includes('[Svc]'));
  });
});