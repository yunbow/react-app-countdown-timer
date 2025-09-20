export interface TimerState {
  totalSeconds: number;
  isRunning: boolean;
  originalTime: number;
}

export interface TimerConfig {
  minTime: number;
  maxTime: number;
  defaultTime: number;
  presetTimes: number[];
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';