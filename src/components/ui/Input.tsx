import React from 'react';
import { View, TextInput, TextInputProps } from 'react-native';
import { Text } from './Text';

interface InputProps extends TextInputProps {
  className?: string;
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  className = '',
  label,
  error,
  leftIcon,
  rightIcon,
  style,
  placeholderTextColor,
  ...props
}: InputProps) {
  const borderStyle = error
    ? 'border-red-500 bg-red-50/10'
    : 'border-neutral-200 dark:border-neutral-800 focus:border-primary dark:focus:border-primary-light';

  return (
    <View className={`w-full mb-4 ${className}`}>
      {label && (
        <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1.5 ml-1">
          {label}
        </Text>
      )}
      
      <View
        className={`flex-row items-center border bg-white dark:bg-neutral-dark rounded-2xl px-4 ${borderStyle}`}
        style={{ height: 56 }}
      >
        {leftIcon && <View className="mr-3">{leftIcon}</View>}
        
        <TextInput
          className="flex-1 text-base text-neutral-dark dark:text-neutral-light h-full font-inter"
          placeholderTextColor={placeholderTextColor || '#9CA3AF'}
          style={style}
          {...props}
        />
        
        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>
      
      {error && (
        <Text className="text-xs text-red-500 mt-1 ml-1 font-medium">
          {error}
        </Text>
      )}
    </View>
  );
}
