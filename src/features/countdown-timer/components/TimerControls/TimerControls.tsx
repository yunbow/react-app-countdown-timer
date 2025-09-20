import React, { useState } from 'react';
import { Button } from '../../../../components/Button';
import { Input } from '../../../../components/Input';
import { TimerStatus } from '../../types';
import { TIMER_CONFIG } from '../../../../Config';
import styles from './TimerControls.module.css';

interface TimerControlsProps {
  onStart: (minutes: number) => void;
  onPause: () => void;
  onReset: () => void;
  status: TimerStatus;
  disabled?: boolean;
}

export const TimerControls: React.FC<TimerControlsProps> = ({
  onStart,
  onPause,
  onReset,
  status,
  disabled = false,
}) => {
  const [inputValue, setInputValue] = useState<string>(TIMER_CONFIG.defaultTime.toString());

  const handleInputChange = (value: string) => {
    const numValue = parseInt(value);
    
    if (value === '') {
      setInputValue('');
    } else if (!isNaN(numValue)) {
      if (numValue < TIMER_CONFIG.minTime) {
        setInputValue(TIMER_CONFIG.minTime.toString());
      } else if (numValue > TIMER_CONFIG.maxTime) {
        setInputValue(TIMER_CONFIG.maxTime.toString());
      } else {
        setInputValue(numValue.toString());
      }
    }
  };

  const handleStart = () => {
    const minutes = parseInt(inputValue);
    if (!isNaN(minutes) && minutes > 0) {
      onStart(minutes);
    } else {
      alert('有効な時間（1以上）を入力してください');
    }
  };

  const isRunning = status === 'running';
  const canStart = status === 'idle' || status === 'paused';
  const canPause = status === 'running';
  const canReset = status !== 'idle';

  return (
    <div className={styles.timerControls}>
      <Input
        type="number"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="分"
        min={TIMER_CONFIG.minTime}
        max={TIMER_CONFIG.maxTime}
        disabled={disabled || isRunning}
        className={styles.timeInput}
      />
      
      <div className={styles.buttons}>
        <Button
          onClick={handleStart}
          disabled={disabled || !canStart}
          variant="success"
        >
          開始
        </Button>
        
        <Button
          onClick={onPause}
          disabled={disabled || !canPause}
          variant="warning"
        >
          一時停止
        </Button>
        
        <Button
          onClick={onReset}
          disabled={disabled || !canReset}
          variant="danger"
        >
          リセット
        </Button>
      </div>
    </div>
  );
};