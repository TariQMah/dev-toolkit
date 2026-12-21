import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TextCaseConverter from './TextCaseConverter';

describe('TextCaseConverter', () => {
  it('offers all ten conversions', () => {
    render(<TextCaseConverter />);
    expect(screen.getAllByRole('radio')).toHaveLength(10);
  });

  it.each([
    ['UPPERCASE', 'HELLO WORLD FOO'],
    ['lowercase', 'hello world foo'],
    ['Title Case', 'Hello World Foo'],
    ['Sentence case', 'Hello world foo'],
    ['camelCase', 'helloWorldFoo'],
    ['PascalCase', 'HelloWorldFoo'],
    ['snake_case', 'hello_world_foo'],
    ['CONSTANT_CASE', 'HELLO_WORLD_FOO'],
    ['kebab-case', 'hello-world-foo'],
    ['dot.case', 'hello.world.foo'],
  ])('converts to %s', async (label, expected) => {
    const user = userEvent.setup();
    render(<TextCaseConverter />);
    await user.click(screen.getByLabelText('Input'));
    await user.paste('Hello WORLD foo');
    await user.click(screen.getByRole('radio', { name: label }));
    expect(screen.getByLabelText(`Result (${label})`)).toHaveValue(expected);
  });

  it('clears and copies', async () => {
    const user = userEvent.setup();
    render(<TextCaseConverter />);
    await user.click(screen.getByLabelText('Input'));
    await user.paste('abc');
    await user.click(screen.getByRole('button', { name: 'Copy result' }));
    expect(await navigator.clipboard.readText()).toBe('ABC');
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByLabelText('Input')).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Copy result' })).toBeDisabled();
  });
});
