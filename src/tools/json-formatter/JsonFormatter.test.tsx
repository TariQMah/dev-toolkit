import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import JsonFormatter from './JsonFormatter';

async function setup(json: string) {
  const user = userEvent.setup();
  render(<JsonFormatter />);
  await user.click(screen.getByLabelText('Input'));
  await user.paste(json);
  return user;
}

describe('JsonFormatter', () => {
  it('formats valid JSON with 2-space indentation by default', async () => {
    const user = await setup('{"a":1,"b":[1,2]}');
    await user.click(screen.getByRole('button', { name: 'Format' }));
    expect(screen.getByLabelText('Output')).toHaveValue(
      '{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n}',
    );
    expect(screen.getByText(/Formatted\./)).toBeInTheDocument();
  });

  it('respects the indentation setting', async () => {
    const user = await setup('{"a":1}');
    await user.selectOptions(screen.getByLabelText('Indentation'), 'tab');
    await user.click(screen.getByRole('button', { name: 'Format' }));
    expect(screen.getByLabelText('Output')).toHaveValue('{\n\t"a": 1\n}');

    await user.selectOptions(screen.getByLabelText('Indentation'), '4');
    await user.click(screen.getByRole('button', { name: 'Format' }));
    expect(screen.getByLabelText('Output')).toHaveValue('{\n    "a": 1\n}');
  });

  it('minifies', async () => {
    const user = await setup('{\n  "a": 1,\n  "b": 2\n}');
    await user.click(screen.getByRole('button', { name: 'Minify' }));
    expect(screen.getByLabelText('Output')).toHaveValue('{"a":1,"b":2}');
  });

  it('validates without replacing the output', async () => {
    const user = await setup('{"a":1}');
    await user.click(screen.getByRole('button', { name: 'Validate' }));
    expect(screen.getByText(/Valid JSON\./)).toBeInTheDocument();
    expect(screen.getByLabelText('Output')).toHaveValue('');
  });

  it('shows an accessible error with line and column for invalid JSON', async () => {
    const user = await setup('{"a":}');
    await user.click(screen.getByRole('button', { name: 'Format' }));
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Invalid JSON');
    expect(alert).toHaveTextContent('line 1, column 6');
    const input = screen.getByLabelText('Input');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(/line 1, column 6/);
    expect(screen.getByLabelText('Output')).toHaveValue('');
  });

  it('reports an error for empty input', async () => {
    const user = userEvent.setup();
    render(<JsonFormatter />);
    await user.click(screen.getByRole('button', { name: 'Format' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/empty/i);
  });

  it('clears input, output and messages', async () => {
    const user = await setup('{"a":1}');
    await user.click(screen.getByRole('button', { name: 'Format' }));
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByLabelText('Input')).toHaveValue('');
    expect(screen.getByLabelText('Output')).toHaveValue('');
    expect(screen.queryByText(/Formatted\./)).not.toBeInTheDocument();
  });

  it('copies the output', async () => {
    const user = await setup('{"a":1}');
    expect(screen.getByRole('button', { name: 'Copy JSON output' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Minify' }));
    await user.click(screen.getByRole('button', { name: 'Copy JSON output' }));
    expect(await navigator.clipboard.readText()).toBe('{"a":1}');
    expect(screen.getByText('Copied to clipboard')).toBeInTheDocument();
  });
});
