/**
 * A small strict JSON scanner that finds where and why a document is invalid.
 *
 * Browsers word JSON.parse errors differently (and some omit the position), so after
 * JSON.parse fails we use this scanner to give the same helpful message everywhere.
 * It never decides whether input is valid; JSON.parse stays the source of truth.
 */
export interface JsonDiagnostic {
  message: string;
  /** Zero-based character offset of the problem. */
  index: number;
}

class ScanError extends Error {
  constructor(
    message: string,
    readonly index: number,
  ) {
    super(message);
  }
}

const WHITESPACE = new Set([' ', '\t', '\n', '\r']);
const ESCAPES = new Set(['"', '\\', '/', 'b', 'f', 'n', 'r', 't']);
const NUMBER = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;

function show(char: string): string {
  if (char === '\n') return 'a line break';
  if (char === '\t') return 'a tab';
  return `"${char}"`;
}

class Scanner {
  private i = 0;

  constructor(private readonly text: string) {}

  run(): void {
    this.skipWhitespace();
    this.value();
    this.skipWhitespace();
    if (this.i < this.text.length) {
      throw new ScanError('Unexpected content after the end of the JSON value', this.i);
    }
  }

  private skipWhitespace() {
    while (this.i < this.text.length && WHITESPACE.has(this.text[this.i])) this.i++;
  }

  private end(): never {
    throw new ScanError('Unexpected end of JSON input', this.text.length);
  }

  private value(): void {
    const char = this.text[this.i];
    if (char === undefined) this.end();
    if (char === '{') return this.object();
    if (char === '[') return this.array();
    if (char === '"') return this.string();
    if (char === '-' || (char >= '0' && char <= '9')) return this.number();
    for (const literal of ['true', 'false', 'null']) {
      if (this.text.startsWith(literal, this.i)) {
        this.i += literal.length;
        return;
      }
    }
    if (char === ',' || char === ']' || char === '}' || char === ':') {
      throw new ScanError(`Unexpected ${show(char)}; a value was expected here`, this.i);
    }
    throw new ScanError(
      `Unexpected ${show(char)}; expected a string, number, object, array, true, false or null`,
      this.i,
    );
  }

  private object(): void {
    this.i++; // {
    this.skipWhitespace();
    if (this.text[this.i] === '}') {
      this.i++;
      return;
    }
    for (;;) {
      this.skipWhitespace();
      const char = this.text[this.i];
      if (char === undefined) this.end();
      if (char === '}') throw new ScanError('Trailing comma is not allowed in JSON', this.i);
      if (char !== '"') {
        throw new ScanError(
          `Expected a double-quoted property name but found ${show(char)}`,
          this.i,
        );
      }
      this.string();
      this.skipWhitespace();
      if (this.text[this.i] === undefined) this.end();
      if (this.text[this.i] !== ':') {
        throw new ScanError(
          `Expected ":" after the property name but found ${show(this.text[this.i])}`,
          this.i,
        );
      }
      this.i++;
      this.skipWhitespace();
      this.value();
      this.skipWhitespace();
      const next = this.text[this.i];
      if (next === undefined) this.end();
      if (next === ',') {
        this.i++;
        continue;
      }
      if (next === '}') {
        this.i++;
        return;
      }
      throw new ScanError(`Expected "," or "}" but found ${show(next)}`, this.i);
    }
  }

  private array(): void {
    this.i++; // [
    this.skipWhitespace();
    if (this.text[this.i] === ']') {
      this.i++;
      return;
    }
    for (;;) {
      this.skipWhitespace();
      if (this.text[this.i] === ']') {
        throw new ScanError('Trailing comma is not allowed in JSON', this.i);
      }
      this.value();
      this.skipWhitespace();
      const next = this.text[this.i];
      if (next === undefined) this.end();
      if (next === ',') {
        this.i++;
        continue;
      }
      if (next === ']') {
        this.i++;
        return;
      }
      throw new ScanError(`Expected "," or "]" but found ${show(next)}`, this.i);
    }
  }

  private string(): void {
    this.i++; // opening quote
    for (;;) {
      const char = this.text[this.i];
      if (char === undefined) throw new ScanError('Unterminated string', this.text.length);
      if (char === '"') {
        this.i++;
        return;
      }
      if (char < ' ') {
        throw new ScanError('Unescaped control character in string (use \\n or \\t)', this.i);
      }
      if (char === '\\') {
        const escape = this.text[this.i + 1];
        if (escape === 'u') {
          if (!/^[\da-fA-F]{4}$/.test(this.text.slice(this.i + 2, this.i + 6))) {
            throw new ScanError('Invalid \\u escape: four hex digits are required', this.i);
          }
          this.i += 6;
          continue;
        }
        if (escape === undefined || !ESCAPES.has(escape)) {
          throw new ScanError('Invalid escape sequence in string', this.i);
        }
        this.i += 2;
        continue;
      }
      this.i++;
    }
  }

  private number(): void {
    NUMBER.lastIndex = this.i;
    const match = NUMBER.exec(this.text);
    if (!match) throw new ScanError('Invalid number', this.i);
    this.i += match[0].length;
  }
}

/** Returns the first syntax problem in `input`, or null if the scanner finds none. */
export function diagnoseJson(input: string): JsonDiagnostic | null {
  try {
    new Scanner(input).run();
    return null;
  } catch (error) {
    if (error instanceof ScanError) return { message: error.message, index: error.index };
    return null; // e.g. stack overflow on pathological nesting: fall back to the engine message
  }
}
