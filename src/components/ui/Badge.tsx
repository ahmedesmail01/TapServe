import React from 'react';
import { View } from 'react-native';
import { Text } from './Text';

interface BadgeProps {
  className?: string;
  label: string;
  type?: 'success' | 'warning' | 'error' | 'info' | 'primary' | 'neutral';
}

export function Badge({
  className = '',
  label,
  type = 'neutral',
}: BadgeProps) {
  let bgClass = 'bg-neutral-100 dark:bg-neutral-800';
  let textClass = 'text-neutral-600 dark:text-neutral-400';

  switch (type) {
    case 'primary':
      bgClass = 'bg-primary/10';
      textClass = 'text-primary dark:text-primary-light';
      break;
    case 'success':
      bgClass = 'bg-emerald-100 dark:bg-emerald-950/30';
      textClass = 'text-emerald-700 dark:text-emerald-400';
      break;
    case 'warning':
      bgClass = 'bg-amber-100 dark:bg-amber-950/30';
      textClass = 'text-amber-700 dark:text-amber-400';
      break;
    case 'error':
      bgClass = 'bg-rose-100 dark:bg-rose-950/30';
      textClass = 'text-rose-700 dark:text-rose-400';
      break;
    case 'info':
      bgClass = 'bg-blue-100 dark:bg-blue-950/30';
      textClass = 'text-blue-700 dark:text-blue-400';
      break;
  }

  return (
    <View className={`px-3 py-1 rounded-full items-center justify-center ${bgClass} ${className}`}>
      <Text className={`text-xs font-semibold tracking-wide capitalize ${textClass}`}>
        {label}
      </Text>
    </View>
  );
}
