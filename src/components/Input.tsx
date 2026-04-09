import React from 'react';
import { View, TextInput, Text, TextInputProps } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: LucideIcon;
  containerClassName?: string;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  leftIcon: LeftIcon, 
  containerClassName = '', 
  ...props 
}) => {
  return (
    <View className={`mb-4 w-full ${containerClassName}`}>
      {label && (
        <Text className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
          {label}
        </Text>
      )}
      <View 
        className={`flex-row items-center px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-2xl ${
          error ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
        }`}
      >
        {LeftIcon && <LeftIcon size={20} className="mr-3" color="#94a3b8" />}
        <TextInput
          placeholderTextColor="#94a3b8"
          className="flex-1 text-gray-900 dark:text-white h-full"
          autoCapitalize="none"
          {...props}
        />
      </View>
      {error && (
        <Text className="mt-1 ml-1 text-xs text-red-500 font-medium">
          {error}
        </Text>
      )}
    </View>
  );
};
