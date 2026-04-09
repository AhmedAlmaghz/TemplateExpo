import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, showBack = true, rightElement }) => {
  const router = useRouter();

  return (
    <View className="px-6 pt-16 pb-6 flex-row items-center justify-between border-b border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950">
      <View className="flex-row items-center flex-1">
        {showBack && (
          <TouchableOpacity 
            className="p-3 bg-gray-50 dark:bg-gray-900 rounded-2xl mr-4" 
            onPress={() => router.back()}
          >
            <ChevronLeft size={24} color="#3b82f6" />
          </TouchableOpacity>
        )}
        <Text className="text-3xl font-black text-gray-900 dark:text-white flex-1" numberOfLines={1}>
          {title}
        </Text>
      </View>
      {rightElement && <View className="ml-4">{rightElement}</View>}
    </View>
  );
};
