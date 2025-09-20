import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import { PresetButtons } from '../../features/countdown-timer/components/PresetButtons';

const meta: Meta<typeof PresetButtons> = {
  title: 'Feature/CountdownTimer/Components/PresetButtons',
  component: PresetButtons,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onPresetSelect: action('preset-select'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};