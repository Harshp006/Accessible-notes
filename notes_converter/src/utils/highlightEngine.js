// simple extractive highlight: pick sentences containing common cue words
const CUE_WORDS = ["important", "note", "definition", "remember", "conclusion", "key", "must", "result", "therefore", "steps", "takeaway"];

export function extractSentences(paragraph) {
  // naive sentence splitter
  return paragraph.match(/[^.!?]+[.!?]?/g) || [paragraph];
}

export function findHighlights(paragraphs) {
  const highlights = []; // {pIndex, sIndex}
  paragraphs.forEach((p, pi) => {
    const sents = extractSentences(p);
    sents.forEach((s, si) => {
      const low = s.toLowerCase();
      // cue word or colon or dash or bullet-like pattern
      if (CUE_WORDS.some(w => low.includes(w)) || /:\s|-\s|•/.test(s) || s.trim().length < 120 && /[A-Z]{2,}/.test(s)) {
        highlights.push({ pIndex: pi, sIndex: si });
      }
    });
  });
  return highlights;
}
