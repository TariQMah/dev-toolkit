import { diagnoseJson } from './diagnose';

export type JsonIndent = 2 | 4 | 'tab';

export interface JsonError {
  message: string;
  /** 1-based line, when the position could be determined. */
  line?: number;
  /** 1-based column, when the position could be determined. */
  column?: number;
}

export type JsonResult = { ok: true; output: string } | { ok: false; error: JsonError };

function locate(input: string, position: number): { line: number; column: number } {
  const lines = input.slice(0, position).split('\n');
  return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

/**
 * Describe why `input` failed to parse. Prefers our own scanner (same wording in every
 * browser); falls back to the engine's message if the scanner finds nothing.
 */
export function describeJsonError(input: string, error: unknown): JsonError {
  const diagnostic = diagnoseJson(input);
  if (diagnostic) {
    return { message: diagnostic.message, ...locate(input, diagnostic.index) };
  }
  const raw = error instanceof Error ? error.message : String(error);
  const lineCol = /line (\d+) column (\d+)/.exec(raw);
  if (lineCol) {
    return { message: raw, line: Number(lineCol[1]), column: Number(lineCol[2]) };
  }
  const position = /position (\d+)/.exec(raw);
  if (position) return { message: raw, ...locate(input, Number(position[1])) };
  return { message: raw };
}

function parse(input: string): { ok: true; value: unknown } | { ok: false; error: JsonError } {
  if (input.trim() === '') {
    return { ok: false, error: { message: 'Input is empty. Paste some JSON to get started.' } };
  }
  try {
    return { ok: true, value: JSON.parse(input) };
  } catch (error) {
    if (error instanceof RangeError) return { ok: false, error: TOO_DEEP };
    return { ok: false, error: describeJsonError(input, error) };
  }
}

const TOO_DEEP: JsonError = {
  message: 'This JSON is nested too deeply to process in the browser.',
};

/** Transform only whitespace, never parsed values, so numbers and keys stay lossless. */
function transformJson(input: string, indent?: JsonIndent): JsonResult {
  const parsed = parse(input);
  if (!parsed.ok) return parsed;

  const tokens = input.match(/"(?:\\.|[^"\\])*"|[{}[\],:]|[^\s{}[\],:"]+/g) ?? [];
  if (indent === undefined) return { ok: true, output: tokens.join('') };

  const unit = indent === 'tab' ? '\t' : ' '.repeat(indent);
  const output: string[] = [];
  let depth = 0;
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const previous = tokens[i - 1];
    const closes = token === '}' || token === ']';
    const previousOpens = previous === '{' || previous === '[';
    if (closes) depth--;
    if ((closes && !previousOpens) || (!closes && previousOpens) || previous === ',') {
      output.push('\n', unit.repeat(depth));
    }
    output.push(token);
    if (token === ':') output.push(' ');
    if (token === '{' || token === '[') {
      depth++;
      if (depth > 512) return { ok: false, error: TOO_DEEP };
    }
  }
  return { ok: true, output: output.join('') };
}

export function formatJson(input: string, indent: JsonIndent = 2): JsonResult {
  return transformJson(input, indent);
}

export function minifyJson(input: string): JsonResult {
  return transformJson(input);
}

export function validateJson(input: string): JsonResult {
  const parsed = parse(input);
  if (!parsed.ok) return parsed;
  return { ok: true, output: 'Valid JSON.' };
}

export function formatErrorLocation(error: JsonError): string {
  if (error.line === undefined || error.column === undefined) return error.message;
  return `${error.message} (line ${error.line}, column ${error.column})`;
}
