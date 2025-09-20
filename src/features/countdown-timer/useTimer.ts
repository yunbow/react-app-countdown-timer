import { useState, useEffect, useCallback } from 'react';
import { TimerState, TimerStatus } from './types';
import { playAlarmSound } from './audioUtils';

interface UseTimerReturn extends TimerState {
  status: TimerStatus;
  start: (minutes?: number) => void;
  pause: () => void;
  reset: () => void;
  setTime: (minutes: number) => void;
}

export const useTimer = (): UseTimerReturn => {
  const [state, setState] = useState<TimerState>({
    totalSeconds: 0,
    isRunning: false,
    originalTime: 0,
  });

  const getStatus = useCallback((): TimerStatus => {
    if (state.totalSeconds === 0 && state.originalTime === 0) return 'idle';
    if (state.totalSeconds === 0 && state.originalTime > 0) return 'finished';
    if (state.isRunning) return 'running';
    return 'paused';
  }, [state.totalSeconds, state.originalTime, state.isRunning]);

  const start = useCallback((minutes?: number) => {
    setState(prevState => {
      if (prevState.totalSeconds === 0 && minutes) {
        const totalSeconds = minutes * 60;
        return {
          totalSeconds,
          isRunning: true,
          originalTime: totalSeconds,
        };
      }
      return {
        ...prevState,
        isRunning: true,
      };
    });
  }, []);

  const pause = useCallback(() => {
    setState(prevState => ({
      ...prevState,
      isRunning: false,
    }));
  }, []);

  const reset = useCallback(() => {
    setState(prevState => ({
      totalSeconds: prevState.originalTime,
      isRunning: false,
      originalTime: prevState.originalTime,
    }));
  }, []);

  const setTime = useCallback((minutes: number) => {
    const totalSeconds = minutes * 60;
    setState({
      totalSeconds,
      isRunning: false,
      originalTime: totalSeconds,
    });
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (state.isRunning && state.totalSeconds > 0) {
      interval = setInterval(() => {
        setState(prevState => {
          const newTotalSeconds = prevState.totalSeconds - 1;
          
          if (newTotalSeconds <= 0) {
            playAlarmSound();
            return {
              totalSeconds: 0,
              isRunning: false,
              originalTime: prevState.originalTime,
            };
          }
          
          return {
            ...prevState,
            totalSeconds: newTotalSeconds,
          };
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [state.isRunning, state.totalSeconds]);

  return {
    ...state,
    status: getStatus(),
    start,
    pause,
    reset,
    setTime,
  };
};