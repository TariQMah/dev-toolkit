import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HashGenerator from './HashGenerator';

const SHA256_ABC = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
const SHA256_EMPTY = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

afterEach(() => vi.unstubAllGlobals());

describe('HashGenerator', () => {
  it('explains that hashing is not encryption', () => {
    render(<HashGenerator />);
    expect(screen.getByText(/Hashing is not encryption/)).toBeInTheDocument();
  });

  it('hashes the empty string initially', async () => {
    render(<HashGenerator />);
    await waitFor(() => expect(screen.getByLabelText('SHA-256')).toHaveValue(SHA256_EMPTY));
  });

  it('computes SHA-256, SHA-384 and SHA-512 as you type', async () => {
    const user = userEvent.setup();
    render(<HashGenerator />);
    await user.click(screen.getByLabelText('Text to hash'));
    await user.paste('abc');
    await waitFor(() => expect(screen.getByLabelText('SHA-256')).toHaveValue(SHA256_ABC));
    expect(screen.getByLabelText('SHA-384')).toHaveValue(
      'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7',
    );
    expect(screen.getByLabelText('SHA-512')).toHaveValue(
      'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f',
    );
  });

  it('can output uppercase hex', async () => {
    const user = userEvent.setup();
    render(<HashGenerator />);
    await user.click(screen.getByLabelText('Text to hash'));
    await user.paste('abc');
    await user.click(screen.getByRole('checkbox', { name: 'Uppercase hex output' }));
    await waitFor(() =>
      expect(screen.getByLabelText('SHA-256')).toHaveValue(SHA256_ABC.toUpperCase()),
    );
  });

  it('copies a hash and clears the input', async () => {
    const user = userEvent.setup();
    render(<HashGenerator />);
    await user.click(screen.getByLabelText('Text to hash'));
    await user.paste('abc');
    await waitFor(() => expect(screen.getByLabelText('SHA-256')).toHaveValue(SHA256_ABC));
    await user.click(screen.getByRole('button', { name: 'Copy SHA-256 hash' }));
    expect(await navigator.clipboard.readText()).toBe(SHA256_ABC);
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByLabelText('Text to hash')).toHaveValue('');
    await waitFor(() => expect(screen.getByLabelText('SHA-256')).toHaveValue(SHA256_EMPTY));
  });

  it('shows an error when Web Crypto is unavailable', () => {
    vi.stubGlobal('crypto', {});
    render(<HashGenerator />);
    expect(screen.getByRole('alert')).toHaveTextContent(/Web Crypto API is not available/);
  });
});
