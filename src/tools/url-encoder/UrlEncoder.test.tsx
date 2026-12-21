import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import UrlEncoder from './UrlEncoder';

async function setup(text: string) {
  const user = userEvent.setup();
  render(<UrlEncoder />);
  await user.click(screen.getByLabelText('Text to encode'));
  await user.paste(text);
  return user;
}

describe('UrlEncoder', () => {
  it('encodes as you type', async () => {
    await setup('a b&c=d');
    expect(screen.getByLabelText('Result')).toHaveValue('a%20b%26c%3Dd');
  });

  it('decodes in decode mode', async () => {
    const user = userEvent.setup();
    render(<UrlEncoder />);
    await user.click(screen.getByRole('radio', { name: 'Decode' }));
    await user.click(screen.getByLabelText('Text to decode'));
    await user.paste('a%20b%26c');
    expect(screen.getByLabelText('Result')).toHaveValue('a b&c');
  });

  it('shows a helpful error for malformed input instead of crashing', async () => {
    const user = userEvent.setup();
    render(<UrlEncoder />);
    await user.click(screen.getByRole('radio', { name: 'Decode' }));
    await user.click(screen.getByLabelText('Text to decode'));
    await user.paste('100%');
    expect(screen.getByRole('alert')).toHaveTextContent(/Malformed input/);
    expect(screen.getByLabelText('Text to decode')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Result')).toHaveValue('');
  });

  it('supports form encoding', async () => {
    const user = await setup('a b');
    await user.click(screen.getByRole('checkbox', { name: /Form encoding/ }));
    expect(screen.getByLabelText('Result')).toHaveValue('a+b');
  });

  it('swaps output into input and flips the mode', async () => {
    const user = await setup('a b');
    await user.click(screen.getByRole('button', { name: /Use output as input/ }));
    expect(screen.getByRole('radio', { name: 'Decode' })).toBeChecked();
    expect(screen.getByLabelText('Text to decode')).toHaveValue('a%20b');
    expect(screen.getByLabelText('Result')).toHaveValue('a b');
  });

  it('clears the input and copies the result', async () => {
    const user = await setup('x y');
    await user.click(screen.getByRole('button', { name: 'Copy result' }));
    expect(await navigator.clipboard.readText()).toBe('x%20y');
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByLabelText('Text to encode')).toHaveValue('');
    expect(screen.getByLabelText('Result')).toHaveValue('');
  });
});
