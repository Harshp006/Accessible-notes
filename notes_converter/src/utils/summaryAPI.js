// fallback free summarizer: pick top N sentences by length+position heuristics
import { extractSentences } from "./highlightEngine";

export function simpleSummarize(text, maxSentences = 3) {
  if (!text) return "";
  const paras = text.split(/\n\s*\n/).filter(Boolean);
  const sentences = [];
  paras.forEach((p, pi) => {
    const sents = extractSentences(p);
    sents.forEach((s, si) => {
      const score = s.length * (1 / (pi + 1)); // earlier paras more weight
      sentences.push({ text: s.trim(), score, index: sentences.length });
    });
  });
  sentences.sort((a, b) => b.score - a.score);
  const top = sentences.slice(0, maxSentences).map(s => s.text);
  return top.join(" ");
}
