export type SpeechStatus = 'spoken' | 'unsupported' | 'no-zh-voice';

export function speakMandarin(text: string): SpeechStatus {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return 'unsupported';
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.92;
    utterance.pitch = 1;

    const voices = synth.getVoices();
    const zhVoice =
      voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('zh'));

    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    synth.speak(utterance);

    if (voices.length > 0 && !zhVoice) {
      return 'no-zh-voice';
    }
    return 'spoken';
  } catch {
    return 'unsupported';
  }
}
