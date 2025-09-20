import React from 'react';
import { Text } from '../../../../components/Text';
import { formatTotalTime } from '../../timeUtils';
import styles from './TimerDisplay.module.css';

interface TimerDisplayProps {
  totalSeconds: number;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ totalSeconds }) => {
  const { minutes, seconds } = formatTotalTime(totalSeconds);

  return (
    <div className={styles.timerDisplay}>
      <Text variant="timer">{minutes}</Text>
      <span className={styles.colon}>:</span>
      <Text variant="timer">{seconds}</Text>
    </div>
  );
};