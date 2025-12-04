// light-weight text cleaning + paragraph split
export function cleanText(raw) {
  if (!raw) return "";
  // Normalize line endings, remove multiple blank lines
  let text = raw.replace(/\r\n/g, "\n").replace(/\n{2,}/g, "\n\n").trim();
  return text;
}

export function splitParagraphs(text) {
  if (!text) return [];
  // Split on double newlines for paragraphs, else split on single newline
  const paras = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  return paras;
}
