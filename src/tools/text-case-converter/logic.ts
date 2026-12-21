export type CaseId =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'camel'
  | 'pascal'
  | 'snake'
  | 'constant'
  | 'kebab'
  | 'dot';

export interface CaseOption {
  id: CaseId;
  label: string;
  example: string;
  convert: (input: string) => string;
}

/** Split text into words, understanding spaces, punctuation, snake_case, kebab-case and camelCase. */
export function splitWords(input: string): string[] {
  return input
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

function capitalise(word: string): string {
  const [first = '', ...rest] = Array.from(word);
  return first.toUpperCase() + rest.join('').toLowerCase();
}

/** Apply an identifier-style conversion to every line independently. */
function perLine(input: string, convertLine: (line: string) => string): string {
  return input.split('\n').map(convertLine).join('\n');
}

export const toUpperCase = (input: string) => input.toUpperCase();

export const toLowerCase = (input: string) => input.toLowerCase();

export function toTitleCase(input: string): string {
  return input.replace(/\p{L}[\p{L}\p{N}'’]*/gu, capitalise);
}

export function toSentenceCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^\s*|[.!?]+\s+|\n+\s*)(\p{L})/gu, (_match, lead: string, letter: string) => {
      return lead + letter.toUpperCase();
    });
}

export function toCamelCase(input: string): string {
  return perLine(input, (line) =>
    splitWords(line)
      .map((word, index) => (index === 0 ? word.toLowerCase() : capitalise(word)))
      .join(''),
  );
}

export function toPascalCase(input: string): string {
  return perLine(input, (line) => splitWords(line).map(capitalise).join(''));
}

export function toSnakeCase(input: string): string {
  return perLine(input, (line) =>
    splitWords(line)
      .map((word) => word.toLowerCase())
      .join('_'),
  );
}

export function toConstantCase(input: string): string {
  return perLine(input, (line) =>
    splitWords(line)
      .map((word) => word.toUpperCase())
      .join('_'),
  );
}

export function toKebabCase(input: string): string {
  return perLine(input, (line) =>
    splitWords(line)
      .map((word) => word.toLowerCase())
      .join('-'),
  );
}

export function toDotCase(input: string): string {
  return perLine(input, (line) =>
    splitWords(line)
      .map((word) => word.toLowerCase())
      .join('.'),
  );
}

export const CASE_OPTIONS: CaseOption[] = [
  { id: 'upper', label: 'UPPERCASE', example: 'HELLO WORLD', convert: toUpperCase },
  { id: 'lower', label: 'lowercase', example: 'hello world', convert: toLowerCase },
  { id: 'title', label: 'Title Case', example: 'Hello World', convert: toTitleCase },
  { id: 'sentence', label: 'Sentence case', example: 'Hello world.', convert: toSentenceCase },
  { id: 'camel', label: 'camelCase', example: 'helloWorld', convert: toCamelCase },
  { id: 'pascal', label: 'PascalCase', example: 'HelloWorld', convert: toPascalCase },
  { id: 'snake', label: 'snake_case', example: 'hello_world', convert: toSnakeCase },
  { id: 'constant', label: 'CONSTANT_CASE', example: 'HELLO_WORLD', convert: toConstantCase },
  { id: 'kebab', label: 'kebab-case', example: 'hello-world', convert: toKebabCase },
  { id: 'dot', label: 'dot.case', example: 'hello.world', convert: toDotCase },
];
