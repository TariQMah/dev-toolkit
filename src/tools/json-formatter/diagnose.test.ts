import { describe, expect, it } from 'vitest';
import { diagnoseJson } from './diagnose';

describe('diagnoseJson: valid input', () => {
  it.each([
    '{}',
    '[]',
    '0',
    '-0.5e+10',
    '"a\\u00e9\\n"',
    'true',
    'null',
    ' \n[1, 2, {"a": [null, false]}]\t',
    '{"nested":{"deep":{"x":[[],[{}]]}}}',
  ])('finds nothing wrong with %s', (input) => {
    expect(diagnoseJson(input)).toBeNull();
  });
});

describe('diagnoseJson: invalid input', () => {
  it.each([
    ['{"a":1,}', 7, /Trailing comma/],
    ['[1,2,]', 5, /Trailing comma/],
    ["{'a':1}", 1, /double-quoted property name/],
    ['{a:1}', 1, /double-quoted property name/],
    ['{"a" 1}', 5, /Expected ":"/],
    ['{"a":1 "b":2}', 7, /Expected "," or "}"/],
    ['[1 2]', 3, /Expected "," or "\]"/],
    ['{"a":}', 5, /value was expected/],
    ['[,1]', 1, /value was expected/],
    ['{"a":1', 6, /end of JSON input/],
    ['[1,', 3, /end of JSON input/],
    ['', 0, /end of JSON input/],
    ['"abc', 4, /Unterminated string/],
    ['"a\nb"', 2, /control character/],
    ['"a\\x"', 2, /Invalid escape/],
    ['"\\u12G4"', 1, /Invalid \\u escape/],
    ['01', 1, /after the end/],
    ['1.', 1, /after the end/],
    ['-', 0, /Invalid number/],
    ['tru', 0, /Unexpected/],
    ['NaN', 0, /Unexpected/],
    ['{"a":1} // note', 8, /after the end/],
    ['{"a":1}{"b":2}', 7, /after the end/],
  ])('%j fails at %i', (input, index, message) => {
    const result = diagnoseJson(input);
    expect(result).not.toBeNull();
    expect(result?.index).toBe(index);
    expect(result?.message).toMatch(message);
  });
});

describe('diagnoseJson: agrees with JSON.parse', () => {
  it('flags exactly the inputs JSON.parse rejects', () => {
    const samples = [
      '{"a":1}',
      '[1,2',
      '{"a":}',
      'true',
      'nul',
      '"x"',
      "'x'",
      '[1,]',
      '{"a":1,"b":[1,{"c":null}]}',
      '01',
      '1e',
      '-',
      '--1',
      '.5',
      '+1',
      '"\\"',
      '[]]',
      '{}}',
      '[',
      '{',
      '"a":1',
      '{"a":01}',
    ];
    for (const sample of samples) {
      let valid = true;
      try {
        JSON.parse(sample);
      } catch {
        valid = false;
      }
      expect(diagnoseJson(sample) === null, `sample ${JSON.stringify(sample)}`).toBe(valid);
    }
  });
});
