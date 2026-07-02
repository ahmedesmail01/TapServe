import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  className?: string;
  elevation?: 'none' | 'low' | 'high';
}

export function Card({
  className = '',
  elevation = 'low',
  children,
  ...props
}: CardProps) {
  let shadowClass = '';
  
  if (elevation === 'low') {
    // Soft subtle shadow matching design systems
    shadowClass = 'shadow-sm shadow-neutral-dark/10';
  } else if (elevation === 'high') {
    shadowClass = 'shadow-md shadow-neutral-dark/15';
  }

  return (
    <View
      className={`bg-white dark:bg-neutral-dark rounded-2xl p-5 border border-neutral-100 dark:border-neutral-800 ${shadowClass} ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
