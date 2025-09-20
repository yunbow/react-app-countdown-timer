import type { Meta, StoryObj } from '@storybook/react';

import { CountdownTimer } from '../../features/countdown-timer/CountdownTimer';

const meta: Meta<typeof CountdownTimer> = {
  title: 'Feature/CountdownTimer/CountdownTimer',
  component: CountdownTimer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};