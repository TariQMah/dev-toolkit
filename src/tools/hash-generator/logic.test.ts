import { describe, expect, it } from 'vitest';
import { hashAll, hashText, isWebCryptoAvailable, toHex } from './logic';

// Reference digests verified with sha256sum, sha384sum and sha512sum.
const ABC = {
  'SHA-256': 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  'SHA-384':
    'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7',
  'SHA-512':
    'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f',
} as const;

describe('hashText', () => {
  it('has Web Crypto available in the test environment', () => {
    expect(isWebCryptoAvailable()).toBe(true);
  });

  it.each(Object.entries(ABC))('%s of "abc"', async (algorithm, expected) => {
    expect(await hashText('abc', algorithm as keyof typeof ABC)).toBe(expected);
  });

  it('hashes the empty string', async () => {
    expect(await hashText('', 'SHA-256')).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    );
  });

  it('supports uppercase hex', async () => {
    expect(await hashText('abc', 'SHA-256', true)).toBe(ABC['SHA-256'].toUpperCase());
  });

  it('encodes input as UTF-8', async () => {
    // Verified with: printf 'é' | sha256sum, printf '🙂' | sha256sum
    expect(await hashText('é', 'SHA-256')).toBe(
      '4a99557e4033c3539de2eb65472017cad5f9557f7a0625a09f1c3f6e2ba69c4c',
    );
    expect(await hashText('🙂', 'SHA-256')).toBe(
      'd06f1525f791397809f9bc98682b5c13318eca4c3123433467fd4dffda44fd14',
    );
  });
});

describe('hashAll', () => {
  it('returns every algorithm', async () => {
    expect(await hashAll('abc')).toEqual(ABC);
  });
});

describe('toHex', () => {
  it('pads single-digit bytes', () => {
    expect(toHex(new Uint8Array([0, 1, 15, 16, 255]).buffer)).toBe('00010f10ff');
    expect(toHex(new Uint8Array([171, 205]).buffer, true)).toBe('ABCD');
  });
});
