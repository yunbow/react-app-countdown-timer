import { AUDIO_CONFIG } from '../../Config';

export const playAlarmSound = (): void => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = AUDIO_CONFIG.frequency;
    gainNode.gain.value = AUDIO_CONFIG.volume;

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();

    setTimeout(() => {
      oscillator.stop();
    }, AUDIO_CONFIG.duration);
  } catch (error) {
    console.error('アラーム音の再生に失敗しました:', error);
  }
};