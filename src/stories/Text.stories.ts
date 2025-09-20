import type { Meta, StoryObj } from '@storybook/react';

import { Text } from '../components/Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['heading', 'title', 'body', 'timer', 'status'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Heading: Story = {
  args: {
    children: 'シンプルタイマー',
    variant: 'heading',
  },
};

export const Title: Story = {
  args: {
    children: 'タイトル',
    variant: 'title',
  },
};

export const Body: Story = {
  args: {
    children: 'これは本文のテキストです。',
    variant: 'body',
  },
};

export const Timer: Story = {
  args: {
    children: '05',
    variant: 'timer',
  },
};

export const Status: Story = {
  args: {
    children: 'タイマー実行中...',
    variant: 'status',
  },
};