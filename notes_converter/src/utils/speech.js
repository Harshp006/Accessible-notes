export function speakText(text, settings = {}) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = settings.rate || 1;
  utter.pitch = settings.pitch || 1;
  window.speechSynthesis.speak(utter);
}
export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
