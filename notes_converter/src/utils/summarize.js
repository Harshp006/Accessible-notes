// src/utils/summarize.js
export function summarizeText(text, maxSentences = 5) {
  if (!text) return "";

  // Split text into sentences
  const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [];

  if (sentences.length <= maxSentences) return text; // short text

  // Count word frequency
  const wordCounts = {};
  const words = text.toLowerCase().match(/\b\w+\b/g) || [];
  words.forEach(word => {
    if (!["the","and","is","in","at","to","of","a","an"].includes(word)) {
      wordCounts[word] = (wordCounts[word] || 0) + 1;
    }
  });

  // Score sentences
  const scored = sentences.map(sentence => {
    const sWords = sentence.toLowerCase().match(/\b\w+\b/g) || [];
    let score = 0;
    sWords.forEach(word => {
      if (wordCounts[word]) score += wordCounts[word];
    });
    return { sentence, score };
  });

  // Sort by score and pick top sentences
  const topSentences = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxSentences)
    .map(s => s.sentence.trim());

  // Return in original order
  topSentences.sort((a, b) => sentences.indexOf(a) - sentences.indexOf(b));

  return topSentences.join(" ");
}
