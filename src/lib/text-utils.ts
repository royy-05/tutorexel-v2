const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "\u2026",
  rsquo: "'",
  lsquo: "'",
  ldquo: '"',
  rdquo: '"',
  ndash: "-",
  mdash: "-",
};

/**
 * Decodes HTML entities and converts literal WP excerpt ellipsis markers
 * ([&hellip;], [...], […]) into a single Unicode ellipsis character ("…").
 * Em-dashes and en-dashes are normalised to ASCII hyphens per project rules.
 */
export function decodeHtmlEntities(str: string | undefined | null): string {
  if (!str) return "";

  let text = String(str);

  // Unwrap one layer of double-encoded entities (e.g. &amp;hellip; -> &hellip;)
  text = text.replace(/&amp;([a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, "&$1");

  // Convert literal WordPress bracketed ellipsis markers to a plain ellipsis character
  text = text.replace(/\[\s*(?:&hellip;|&#0*8230;|&#x0*2026;|\.\.\.|\u2026)\s*\]/gi, "\u2026");

  // Decode hex numeric entities
  text = text.replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
    const code = parseInt(hex, 16);
    if (isNaN(code)) return "";
    if (code === 0x2013 || code === 0x2014) return "-";
    if (code === 0x2026) return "\u2026";
    if (code === 0x00a0) return " ";
    return String.fromCodePoint(code);
  });

  // Decode decimal numeric entities
  text = text.replace(/&#0*(\d+);/g, (_, dec) => {
    const code = parseInt(dec, 10);
    if (isNaN(code)) return "";
    if (code === 8211 || code === 8212) return "-";
    if (code === 8230) return "\u2026";
    if (code === 160) return " ";
    return String.fromCodePoint(code);
  });

  // Decode named HTML entities
  text = text.replace(/&([a-zA-Z]+);/g, (full, name) => {
    const mapped = NAMED_ENTITIES[name.toLowerCase()];
    return mapped !== undefined ? mapped : full;
  });

  // Normalise any stray bracketed ellipsis that appeared after numeric decoding
  text = text.replace(/\[\s*\u2026\s*\]/g, "\u2026");

  return text;
}

/**
 * Strips any HTML tags, collapses whitespace, and decodes entities/ellipses.
 */
export function decodeBlogText(str: string | undefined | null): string {
  if (!str) return "";
  const withoutTags = String(str).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return decodeHtmlEntities(withoutTags).replace(/\s+/g, " ").trim();
}
