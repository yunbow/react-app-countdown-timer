import { TimerConfig } from './features/countdown-timer/types';

export const TIMER_CONFIG: TimerConfig = {
  minTime: 1,
  maxTime: 60,
  defaultTime: 5,
  presetTimes: [1, 3, 5, 10],
};

export const AUDIO_CONFIG = {
  frequency: 800,
  duration: 1000,
  volume: 0.5,
} as const;