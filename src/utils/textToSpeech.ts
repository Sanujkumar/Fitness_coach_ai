export class TextToSpeechService {
  private synth: SpeechSynthesis | null = null;
  private utterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synth = window.speechSynthesis;
    }
  }

  speak(text: string, options?: {
    rate?: number;
    pitch?: number;
    volume?: number;
    lang?: string;
  }): void {
    if (!this.synth) return;

    // Cancel any ongoing speech
    this.synth.cancel();

    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.rate = options?.rate || 1;
    this.utterance.pitch = options?.pitch || 1;
    this.utterance.volume = options?.volume || 1;
    this.utterance.lang = options?.lang || 'en-US';

    this.synth.speak(this.utterance);
  }

  pause(): void {
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
    }
  }

  resume(): void {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  stop(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  isSpeaking(): boolean {
    return this.synth?.speaking || false;
  }

  isPaused(): boolean {
    return this.synth?.paused || false;
  }
}

export const ttsService = new TextToSpeechService();
