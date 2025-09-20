import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import { TimerControls } from '../../features/countdown-timer/components/TimerControls';

const meta: Meta<typeof TimerControls> = {
  title: 'Feature/CountdownTimer/Components/TimerControls',
  component: TimerControls,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['idle', 'running', 'paused', 'finished'],
    },
  },
  args: {
    onStart: action('start'),
    onPause: action('pause'),
    onReset: action('reset'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  args: {
    status: 'idle',
  },
};

export const Running: Story = {
  args: {
    status: 'running',
  },
};

export const Paused: Story = {
  args: {
    status: 'paused',
  },
};

export const Finished: Story = {
  args: {
    status: 'finished',
  },
};

export const Disabled: Story = {
  args: {
    status: 'idle',
    disabled: true,
  },
};