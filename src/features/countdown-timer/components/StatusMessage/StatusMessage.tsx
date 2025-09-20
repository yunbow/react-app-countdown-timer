import React from 'react';
import { Text } from '../../../../components/Text';
import { TimerStatus } from '../../types';
import styles from './StatusMessage.module.css';

interface StatusMessageProps {
  status: TimerStatus;
}

const getStatusMessage = (status: TimerStatus): string => {
  switch (status) {
    case 'idle':
      return '時間を設定して「開始」を押してください';
    case 'running':
      return 'タイマー実行中...';
    case 'paused':
      return '一時停止中...';
    case 'finished':
      return '時間になりました！';
    default:
      return '';
  }
};

export const StatusMessage: React.FC<StatusMessageProps> = ({ status }) => {
  return (
    <div className={styles.statusMessage}>
      <Text variant="status">{getStatusMessage(status)}</Text>
    </div>
  );
};