import { describe, expect, it } from 'vitest';
import {
  CASE_OPTIONS,
  splitWords,
  toCamelCase,
  toKebabCase,
  toLowerCase,
  toSentenceCase,
  toSnakeCase,
  toTitleCase,
  toUpperCase,
} from './logic';

describe('splitWords', () => {
  it('splits on spaces, punctuation, underscores and hyphens', () => {
    expect(splitWords('hello, world_foo-bar')).toEqual(['hello', 'world', 'foo', 'bar']);
  });

  it('splits camelCase and PascalCase', () => {
    expect(splitWords('helloWorldFoo')).toEqual(['hello', 'World', 'Foo']);
    expect(splitWords('HelloWorld')).toEqual(['Hello', 'World']);
  });

  it('keeps acronyms together', () => {
    expect(splitWords('parseHTMLString')).toEqual(['parse', 'HTML', 'String']);
    expect(splitWords('XMLHttpRequest')).toEqual(['XML', 'Http', 'Request']);
  });

  it('handles digits and empty input', () => {
    expect(splitWords('version2Beta')).toEqual(['version2', 'Beta']);
    expect(splitWords('')).toEqual([]);
    expect(splitWords('  ---  ')).toEqual([]);
  });
});

describe('simple conversions', () => {
  it('uppercase and lowercase', () => {
    expect(toUpperCase('Hello wörld')).toBe('HELLO WÖRLD');
    expect(toLowerCase('Hello WÖRLD')).toBe('hello wörld');
  });
});

describe('toTitleCase', () => {
  it('capitalises each word and lowercases the rest', () => {
    expect(toTitleCase('the qUICK brown fox')).toBe('The Quick Brown Fox');
  });

  it('keeps apostrophes inside words', () => {
    expect(toTitleCase("don't stop, it's fine")).toBe("Don't Stop, It's Fine");
  });

  it('preserves spacing, punctuation and newlines', () => {
    expect(toTitleCase('one  two\nthree-four')).toBe('One  Two\nThree-Four');
  });

  it('handles empty input', () => {
    expect(toTitleCase('')).toBe('');
  });
});

describe('toSentenceCase', () => {
  it('capitalises the first letter of each sentence', () => {
    expect(toSentenceCase('HELLO there. how ARE you? fine! ok')).toBe(
      'Hello there. How are you? Fine! Ok',
    );
  });

  it('handles leading whitespace and new lines', () => {
    expect(toSentenceCase('  first line\nsecond line')).toBe('  First line\nSecond line');
  });

  it('does not capitalise after abbreviations without a following space', () => {
    expect(toSentenceCase('version 1.2.3 is out')).toBe('Version 1.2.3 is out');
  });
});

describe('toCamelCase', () => {
  it('converts from several styles', () => {
    expect(toCamelCase('hello world')).toBe('helloWorld');
    expect(toCamelCase('hello_world_foo')).toBe('helloWorldFoo');
    expect(toCamelCase('Hello-World')).toBe('helloWorld');
    expect(toCamelCase('HELLO WORLD')).toBe('helloWorld');
  });

  it('works per line', () => {
    expect(toCamelCase('first name\nlast name')).toBe('firstName\nlastName');
  });

  it('returns an empty string when there are no words', () => {
    expect(toCamelCase('---')).toBe('');
  });
});

describe('toSnakeCase', () => {
  it('converts from several styles', () => {
    expect(toSnakeCase('Hello World')).toBe('hello_world');
    expect(toSnakeCase('helloWorldFoo')).toBe('hello_world_foo');
    expect(toSnakeCase('hello-world')).toBe('hello_world');
    expect(toSnakeCase('parseHTMLString')).toBe('parse_html_string');
  });
});

describe('toKebabCase', () => {
  it('converts from several styles', () => {
    expect(toKebabCase('Hello World')).toBe('hello-world');
    expect(toKebabCase('hello_world')).toBe('hello-world');
    expect(toKebabCase('helloWorld')).toBe('hello-world');
  });

  it('handles non-ASCII letters', () => {
    expect(toKebabCase('Crème Brûlée')).toBe('crème-brûlée');
  });
});

describe('CASE_OPTIONS', () => {
  it('lists the seven required conversions with unique ids', () => {
    expect(CASE_OPTIONS).toHaveLength(10);
    expect(new Set(CASE_OPTIONS.map((option) => option.id)).size).toBe(10);
  });

  it('produces each documented example from "hello world"', () => {
    for (const option of CASE_OPTIONS) {
      expect(option.convert('hello world')).toBe(option.example);
    }
  });
});

describe('mixed-case input', () => {
  it('treats a lower-to-upper transition as a word boundary', () => {
    // "wORLD" reads as the camelCase words "w" and "ORLD"; this is a documented limitation.
    expect(toSnakeCase('Hello wORLD')).toBe('hello_w_orld');
  });
});


describe('new case options', () => {
  const byId = (id: string) => CASE_OPTIONS.find((option) => option.id === id)!.convert;
  it('converts PascalCase, CONSTANT_CASE and dot.case', () => {
    expect(byId('pascal')('hello world')).toBe('HelloWorld');
    expect(byId('constant')('hello world')).toBe('HELLO_WORLD');
    expect(byId('dot')('hello world')).toBe('hello.world');
  });
  it('works per line', () => {
    expect(byId('pascal')('first name\nlast name')).toBe('FirstName\nLastName');
    expect(byId('constant')('first name\nlast name')).toBe('FIRST_NAME\nLAST_NAME');
    expect(byId('dot')('first name\nlast name')).toBe('first.name\nlast.name');
  });
});
