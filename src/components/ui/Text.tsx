import React from 'react';
import { Text as RNText, TextProps } from 'react-native';

interface CustomTextProps extends TextProps {
  className?: string;
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'body-sm' | 'label' | 'label-sm';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function Text({
  className = '',
  variant = 'body',
  weight = 'normal',
  style,
  ...props
}: CustomTextProps) {
  let sizeClass = 'text-base';
  let weightClass = 'font-normal';

  switch (variant) {
    case 'h1':
      sizeClass = 'text-3xl tracking-tight';
      weightClass = 'font-bold';
      break;
    case 'h2':
      sizeClass = 'text-xl';
      weightClass = 'font-semibold';
      break;
    case 'h3':
      sizeClass = 'text-lg';
      weightClass = 'font-semibold';
      break;
    case 'body':
      sizeClass = 'text-base';
      weightClass = 'font-normal';
      break;
    case 'body-sm':
      sizeClass = 'text-sm';
      weightClass = 'font-normal';
      break;
    case 'label':
      sizeClass = 'text-sm uppercase tracking-wider';
      weightClass = 'font-medium';
      break;
    case 'label-sm':
      sizeClass = 'text-xs uppercase tracking-wider';
      weightClass = 'font-semibold';
      break;
  }

  // Override default weight if explicitly passed
  if (weight !== 'normal') {
    switch (weight) {
      case 'medium':
        weightClass = 'font-medium';
        break;
      case 'semibold':
        weightClass = 'font-semibold';
        break;
      case 'bold':
        weightClass = 'font-bold';
        break;
    }
  }

  return (
    <RNText
      className={`${sizeClass} ${weightClass} text-neutral-dark dark:text-neutral-light ${className}`}
      style={style}
      {...props}
    />
  );
}
