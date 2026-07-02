import React from 'react';
import { TouchableOpacity, ActivityIndicator, View, TouchableOpacityProps } from 'react-native';
import { Text } from './Text';

interface ButtonProps extends TouchableOpacityProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  label: string;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  className = '',
  variant = 'primary',
  label,
  isLoading = false,
  disabled,
  leftIcon,
  rightIcon,
  ...props
}: ButtonProps) {
  let btnStyle = 'bg-primary py-4 px-6 rounded-2xl flex-row items-center justify-center';
  let textStyle = 'text-white text-center text-base font-semibold';
  let indicatorColor = '#FFFFFF';

  if (variant === 'primary') {
    btnStyle = 'bg-primary py-4 px-6 rounded-2xl flex-row items-center justify-center active:bg-primary-dark';
    textStyle = 'text-white text-center text-base font-semibold';
    indicatorColor = '#FFFFFF';
  } else if (variant === 'accent') {
    btnStyle = 'bg-accent py-4 px-6 rounded-2xl flex-row items-center justify-center active:bg-accent-dark';
    textStyle = 'text-white text-center text-base font-semibold';
    indicatorColor = '#FFFFFF';
  } else if (variant === 'secondary') {
    btnStyle = 'bg-neutral-light py-4 px-6 rounded-2xl flex-row items-center justify-center dark:bg-neutral-dark';
    textStyle = 'text-primary dark:text-accent font-semibold';
    indicatorColor = '#0F766E';
  } else if (variant === 'outline') {
    btnStyle = 'border-2 border-primary py-3.5 px-6 rounded-2xl flex-row items-center justify-center bg-transparent';
    textStyle = 'text-primary text-center text-base font-semibold';
    indicatorColor = '#0F766E';
  } else if (variant === 'ghost') {
    btnStyle = 'py-3 px-6 rounded-2xl flex-row items-center justify-center bg-transparent';
    textStyle = 'text-primary text-center text-base font-semibold';
    indicatorColor = '#0F766E';
  }

  const isBtnDisabled = disabled || isLoading;
  const disabledStyle = isBtnDisabled ? 'opacity-50' : '';

  return (
    <TouchableOpacity
      className={`${btnStyle} ${disabledStyle} ${className}`}
      disabled={isBtnDisabled}
      activeOpacity={0.7}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={indicatorColor} />
      ) : (
        <View className="flex-row items-center justify-center">
          {leftIcon && <View className="mr-2">{leftIcon}</View>}
          <Text className={textStyle}>{label}</Text>
          {rightIcon && <View className="ml-2">{rightIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
}
