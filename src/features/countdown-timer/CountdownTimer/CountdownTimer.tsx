import React from 'react';
import { Text } from '../../../components/Text';
import { TimerDisplay } from '../components/TimerDisplay';
import { TimerControls } from '../components/TimerControls';
import { PresetButtons } from '../components/PresetButtons';
import { StatusMessage } from '../components/StatusMessage';
import { useTimer } from '../useTimer';
import styles from './CountdownTimer.module.css';

export const CountdownTimer: React.FC = () => {
  const { totalSeconds, status, start, pause, reset, setTime } = useTimer();

  const handleStart = (minutes: number) => {
    start(minutes);
  };

  const handlePresetSelect = (minutes: number) => {
    if (status !== 'running') {
      setTime(minutes);
    }
  };

  return (
    <div className={styles.container}>
      <Text variant="heading">シンプルタイマー</Text>
      
      <TimerDisplay totalSeconds={totalSeconds} />
      
      <TimerControls
        onStart={handleStart}
        onPause={pause}
        onReset={reset}
        status={status}
      />
      
      <PresetButtons
        onPresetSelect={handlePresetSelect}
        disabled={status === 'running'}
      />
      
      <StatusMessage status={status} />
    </div>
  );
};