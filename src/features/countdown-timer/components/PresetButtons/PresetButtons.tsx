import React from 'react';
import { Button } from '../../../../components/Button';
import { TIMER_CONFIG } from '../../../../Config';
import styles from './PresetButtons.module.css';

interface PresetButtonsProps {
  onPresetSelect: (minutes: number) => void;
  disabled?: boolean;
}

export const PresetButtons: React.FC<PresetButtonsProps> = ({
  onPresetSelect,
  disabled = false,
}) => {
  return (
    <div className={styles.presetButtons}>
      {TIMER_CONFIG.presetTimes.map((time) => (
        <Button
          key={time}
          onClick={() => onPresetSelect(time)}
          disabled={disabled}
          variant="primary"
          className={styles.presetButton}
        >
          {time}分
        </Button>
      ))}
    </div>
  );
};