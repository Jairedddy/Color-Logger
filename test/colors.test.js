import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { FG, colorize, bold, dim } from '../src/colors.js';

describe('colorize()', () => {
  it('wraps a string in an ANSI code and reset when enabled', () => {
    const result = colorize('hello', FG.cyan, true);
    assert.ok(result.startsWith('\x1b['));
    assert.ok(result.endsWith('\x1b[0m'));
    assert.ok(result.includes('hello'));
  });

  it('returns the string unchanged when disabled', () => {
    const result = colorize('hello', FG.cyan, false);
    assert.equal(result, 'hello');
  });

  it('wraps each color code correctly', () => {
    const colors = [FG.cyan, FG.yellow, FG.red, FG.green, FG.white, FG.gray];
    for (const code of colors) {
      const out = colorize('x', code, true);
      assert.ok(out.includes(code));
    }
  });
});

describe('bold()', () => {
  it('wraps a string in bold ANSI code when enabled', () => {
    const result = bold('hello', true);
    assert.ok(result.includes('\x1b[1m'));
    assert.ok(result.includes('hello'));
    assert.ok(result.endsWith('\x1b[0m'));
  });

  it('returns the string unchanged when disabled', () => {
    assert.equal(bold('hello', false), 'hello');
  });
});

describe('dim()', () => {
  it('wraps a string in dim ANSI code when enabled', () => {
    const result = dim('hello', true);
    assert.ok(result.includes('\x1b[2m'));
    assert.ok(result.includes('hello'));
  });

  it('returns the string unchanged when disabled', () => {
    assert.equal(dim('hello', false), 'hello');
  });
});