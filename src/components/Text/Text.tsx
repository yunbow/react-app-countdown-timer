import React from 'react';
import styles from './Text.module.css';

interface TextProps {
  children: React.ReactNode;
  variant?: 'heading' | 'title' | 'body' | 'timer' | 'status';
  className?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  className = '',
}) => {
  const textClass = [styles.text, styles[variant], className].filter(Boolean).join(' ');

  const getTag = () => {
    switch (variant) {
      case 'heading':
        return 'h1';
      case 'title':
        return 'h2';
      case 'timer':
        return 'span';
      default:
        return 'p';
    }
  };

  const Tag = getTag() as keyof JSX.IntrinsicElements;

  return <Tag className={textClass}>{children}</Tag>;
};