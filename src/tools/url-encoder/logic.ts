export interface UrlOptions {
  /** Form encoding: spaces become "+" when encoding, and "+" becomes a space when decoding. */
  formEncoding?: boolean;
}

export type UrlResult = { ok: true; output: string } | { ok: false; error: string };

export function encodeUrl(input: string, { formEncoding = false }: UrlOptions = {}): UrlResult {
  try {
    const encoded = encodeURIComponent(input);
    return { ok: true, output: formEncoding ? encoded.replace(/%20/g, '+') : encoded };
  } catch {
    // encodeURIComponent throws URIError on lone surrogates.
    return {
      ok: false,
      error:
        'This text contains an invalid Unicode sequence (a lone surrogate) and cannot be encoded.',
    };
  }
}

export function decodeUrl(input: string, { formEncoding = false }: UrlOptions = {}): UrlResult {
  try {
    const source = formEncoding ? input.replace(/\+/g, ' ') : input;
    return { ok: true, output: decodeURIComponent(source) };
  } catch {
    return {
      ok: false,
      error:
        'Malformed input: a "%" is not followed by two hex digits, or the percent-encoded bytes are not valid UTF-8.',
    };
  }
}
