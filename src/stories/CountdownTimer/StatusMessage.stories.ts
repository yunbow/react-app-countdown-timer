import type { Meta, StoryObj } from '@storybook/react';

import { StatusMessage } from '../../features/countdown-timer/components/StatusMessage';

const meta: Meta<typeof StatusMessage> = {
  title: 'Feature/CountdownTimer/Components/StatusMessage',
  component: StatusMessage,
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