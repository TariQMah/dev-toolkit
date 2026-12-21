import { describe, expect, it } from 'vitest';
import {
  describeJsonError,
  formatErrorLocation,
  formatJson,
  minifyJson,
  validateJson,
} from './logic';

describe('formatJson', () => {
  it('pretty prints with 2 spaces by default', () => {
    const result = formatJson('{"a":1,"b":[1,2]}');
    expect(result).toEqual({
      ok: true,
      output: '{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n}',
    });
  });

  it('supports 4 spaces and tabs', () => {
    expect(formatJson('{"a":1}', 4)).toEqual({ ok: true, output: '{\n    "a": 1\n}' });
    expect(formatJson('{"a":1}', 'tab')).toEqual({ ok: true, output: '{\n\t"a": 1\n}' });
  });

  it('handles primitives and empty containers', () => {
    expect(formatJson('42')).toEqual({ ok: true, output: '42' });
    expect(formatJson('"hi"')).toEqual({ ok: true, output: '"hi"' });
    expect(formatJson('null')).toEqual({ ok: true, output: 'null' });
    expect(formatJson('{}')).toEqual({ ok: true, output: '{}' });
    expect(formatJson('[]')).toEqual({ ok: true, output: '[]' });
  });

  it('preserves unicode', () => {
    expect(formatJson('{"k":"héllo 🌍"}')).toEqual({ ok: true, output: '{\n  "k": "héllo 🌍"\n}' });
  });

  it('reports invalid JSON', () => {
    const result = formatJson('{"a":}');
    expect(result.ok).toBe(false);
  });

  it('rejects empty and whitespace-only input', () => {
    for (const input of ['', '   \n\t']) {
      const result = formatJson(input);
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.error.message).toMatch(/empty/i);
    }
  });

  it('rejects trailing commas, single quotes and comments', () => {
    expect(formatJson('{"a":1,}').ok).toBe(false);
    expect(formatJson("{'a':1}").ok).toBe(false);
    expect(formatJson('{"a":1} // note').ok).toBe(false);
  });
});

describe('minifyJson', () => {
  it('removes whitespace', () => {
    expect(minifyJson('{\n  "a": 1,\n  "b": [ 1, 2 ]\n}')).toEqual({
      ok: true,
      output: '{"a":1,"b":[1,2]}',
    });
  });

  it('fails on invalid input', () => {
    expect(minifyJson('[1,').ok).toBe(false);
  });
});

describe('validateJson', () => {
  it('accepts valid JSON', () => {
    expect(validateJson('{"ok":true}')).toEqual({ ok: true, output: 'Valid JSON.' });
  });

  it('rejects invalid JSON with a message', () => {
    const result = validateJson('{"ok":tru}');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.message.length).toBeGreaterThan(0);
  });
});

describe('error locations', () => {
  it('reports line and column from our scanner', () => {
    const result = formatJson('{\n  "a": 1,\n  "b": ,\n}');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.line).toBe(3);
      expect(result.error.column).toBe(8);
      expect(result.error.message).toMatch(/value was expected/);
    }
  });

  it('falls back to the engine message when the scanner finds nothing', () => {
    // Valid JSON passed with a fake engine error: only the fallback path can explain it.
    expect(describeJsonError('1', new SyntaxError('Bad token at position 0'))).toMatchObject({
      line: 1,
      column: 1,
    });
    expect(describeJsonError('1', new SyntaxError('Boom (line 2 column 5)'))).toMatchObject({
      line: 2,
      column: 5,
    });
    expect(describeJsonError('1', new Error('Unknown'))).toEqual({ message: 'Unknown' });
  });

  it('formats a location suffix', () => {
    expect(formatErrorLocation({ message: 'Bad', line: 1, column: 2 })).toBe(
      'Bad (line 1, column 2)',
    );
    expect(formatErrorLocation({ message: 'Bad' })).toBe('Bad');
  });
});

describe('pathological nesting', () => {
  it('reports an error instead of throwing on extremely deep input', () => {
    const deep = '['.repeat(200000) + ']'.repeat(200000);
    for (const run of [() => formatJson(deep), () => minifyJson(deep), () => validateJson(deep)]) {
      expect(run).not.toThrow();
    }
  });
});


describe('lossless whitespace transformations', () => {
  it('preserves large integers, precise decimals and exponent notation', () => {
    const input = '{"id":9007199254740993,"decimal":0.1234567890123456789,"big":1e400,"zero":-0}';
    expect(minifyJson(input)).toEqual({ ok: true, output: input });
    expect(formatJson(input)).toEqual({
      ok: true,
      output: '{\n  "id": 9007199254740993,\n  "decimal": 0.1234567890123456789,\n  "big": 1e400,\n  "zero": -0\n}',
    });
  });

  it('preserves key order, duplicate keys and escapes', () => {
    const input = String.raw`{ "2": 0, "1": 1, "1": 2, "text": "a  b \" [ ] \u0061" }`;
    const expected = String.raw`{"2":0,"1":1,"1":2,"text":"a  b \" [ ] \u0061"}`;
    expect(minifyJson(input)).toEqual({ ok: true, output: expected });
    const formatted = formatJson(input);
    expect(formatted.ok && minifyJson(formatted.output)).toEqual({ ok: true, output: expected });
  });

  it('formats nested empty containers without extra blank lines', () => {
    expect(formatJson('[ {}, [], {"nested":[]} ]')).toEqual({
      ok: true,
      output: '[\n  {},\n  [],\n  {\n    "nested": []\n  }\n]',
    });
  });
});
