import type { Meta, StoryObj } from '@storybook/react';

import { TimerDisplay } from '../../features/countdown-timer/components/TimerDisplay';

const meta: Meta<typeof TimerDisplay> = {
  title: 'Feature/CountdownTimer/Components/TimerDisplay',
  component: TimerDisplay,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const FiveMinutes: Story = {
  args: {
    totalSeconds: 300, // 5分
  },
};

export const OneMinute: Story = {
  args: {
    totalSeconds: 60, // 1分
  },
};

export const TenSeconds: Story = {
  args: {
    totalSeconds: 10, // 10秒
  },
};

export const Zero: Story = {
  args: {
    totalSeconds: 0, // 0秒
  },
};