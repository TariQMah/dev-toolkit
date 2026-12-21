export const HASH_ALGORITHMS = ['SHA-256', 'SHA-384', 'SHA-512'] as const;

export type HashAlgorithm = (typeof HASH_ALGORITHMS)[number];

export function isWebCryptoAvailable(): boolean {
  return (
    typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.subtle !== 'undefined'
  );
}

export function toHex(buffer: ArrayBuffer, uppercase = false): string {
  const hex = Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join(
    '',
  );
  return uppercase ? hex.toUpperCase() : hex;
}

/** Hash text (encoded as UTF-8) with the browser's Web Crypto API. Nothing leaves the device. */
export async function hashText(
  text: string,
  algorithm: HashAlgorithm,
  uppercase = false,
): Promise<string> {
  if (!isWebCryptoAvailable()) {
    throw new Error(
      'Web Crypto is not available. Open this page over HTTPS or on localhost in a modern browser.',
    );
  }
  const data = new TextEncoder().encode(text);
  const digest = await globalThis.crypto.subtle.digest(algorithm, data);
  return toHex(digest, uppercase);
}

export async function hashAll(
  text: string,
  uppercase = false,
): Promise<Record<HashAlgorithm, string>> {
  const entries = await Promise.all(
    HASH_ALGORITHMS.map(
      async (algorithm) => [algorithm, await hashText(text, algorithm, uppercase)] as const,
    ),
  );
  return Object.fromEntries(entries) as Record<HashAlgorithm, string>;
}
