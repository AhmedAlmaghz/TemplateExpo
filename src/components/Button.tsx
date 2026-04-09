import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  isLoading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  className?: string;
  textClassName?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  isLoading = false, 
  leftIcon: LeftIcon, 
  rightIcon: RightIcon, 
  className = '', 
  textClassName = '' 
}) => {
  const variants = {
    primary: 'bg-blue-600 dark:bg-blue-500',
    secondary: 'bg-gray-200 dark:bg-gray-800',
    outline: 'bg-transparent border border-gray-300 dark:border-gray-700',
    danger: 'bg-red-600 dark:bg-red-500',
  };

  const textVariants = {
    primary: 'text-white',
    secondary: 'text-gray-900 dark:text-gray-100',
    outline: 'text-gray-900 dark:text-gray-100',
    danger: 'text-white',
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={isLoading}
      onPress={onPress}
      className={`flex-row items-center justify-center px-6 py-4 rounded-xl ${variants[variant]} ${isLoading ? 'opacity-50' : ''} ${className}`}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={variant === 'outline' ? '#000' : '#fff'} />
      ) : (
        <View className="flex-row items-center">
          {LeftIcon && <LeftIcon size={20} className="mr-2" color={variant === 'outline' ? '#000' : '#fff'} />}
          <Text className={`text-center font-bold text-lg ${textVariants[variant]} ${textClassName}`}>
            {title}
          </Text>
          {RightIcon && <RightIcon size={20} className="ml-2" color={variant === 'outline' ? '#000' : '#fff'} />}
        </View>
      )}
    </TouchableOpacity>
  );
};
