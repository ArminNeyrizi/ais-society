// Unicode-aware text direction: Persian prose stays RTL even if it starts with AIS or an English term.
export function hasArabicLetters(text: string): boolean {
  return Array.from(text).some(ch => /\p{Script=Arabic}/u.test(ch) && /\p{Letter}/u.test(ch));
}

export function textDirection(text: string): { dir: 'rtl' | 'ltr'; lang?: 'fa' | 'en' } {
  if (hasArabicLetters(text)) return { dir: 'rtl', lang: 'fa' };
  return /[A-Za-z]/.test(text) ? { dir: 'ltr', lang: 'en' } : { dir: 'ltr' };
}

// Capture Latin names, technical identifiers, and multiword phrases as isolated runs.
// Preserve surrounding punctuation/spacing exactly; the browser renders other scripts normally.
export function splitBidiText(text: string): { value: string; latin: boolean }[] {
  if (!hasArabicLetters(text)) return [{ value: text, latin: false }];
  const pattern = /[A-Za-z][A-Za-z0-9]*(?:(?:[._+/#@%:-][A-Za-z0-9]+)|(?:[ \t]+[A-Za-z0-9]+)|(?:[ \t]*[·&+/×–-][ \t]*[A-Za-z0-9]+))*/g;
  const result: { value: string; latin: boolean }[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > cursor) result.push({ value: text.slice(cursor, start), latin: false });
    result.push({ value: match[0], latin: true });
    cursor = start + match[0].length;
  }
  if (cursor < text.length) result.push({ value: text.slice(cursor), latin: false });
  return result.length ? result : [{ value: text, latin: false }];
}
