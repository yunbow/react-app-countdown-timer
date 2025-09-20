import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import { Input } from '../components/Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'number'],
    },
  },
  args: { onChange: action('change') },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    value: '',
    placeholder: 'テキストを入力',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    value: 5,
    placeholder: '分',
    min: 1,
    max: 60,
  },
};

export const Disabled: Story = {
  args: {
    value: 'Disabled',
    disabled: true,
  },
};