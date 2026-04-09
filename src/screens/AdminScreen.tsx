import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Users, Settings, BarChart3, ChevronLeft, ShieldAlert, Database, Globe } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export function AdminScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      <View className="px-6 pt-16 pb-6 flex-row items-center border-b border-gray-100 dark:border-gray-900">
        <TouchableOpacity 
          className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl mr-4" 
          onPress={() => router.back()}
        >
          <ChevronLeft size={24} color="#3b82f6" />
        </TouchableOpacity>
        <Text className="text-3xl font-black text-gray-900 dark:text-white">{t('common.admin')}</Text>
      </View>

      <ScrollView className="flex-1 p-6">
        <View className="bg-red-50 dark:bg-red-900/10 p-6 rounded-[32px] mb-8 flex-row items-center border border-red-100 dark:border-red-900/20">
          <View className="p-4 bg-white dark:bg-red-500 rounded-2xl">
            <ShieldAlert size={32} color="#ef4444" />
          </View>
          <View className="ml-5">
             <Text className="text-red-600 dark:text-red-400 font-extrabold text-xl">System Secure</Text>
             <Text className="text-red-700/60 dark:text-red-300/40 font-medium">Monitoring active</Text>
          </View>
        </View>

        <Text className="text-2xl font-black text-gray-900 dark:text-white mb-6">Core Modules</Text>
        
        <AdminListItem 
          title="User Management" 
          subtitle="Manage app roles & access" 
          Icon={Users} 
        />
        <AdminListItem 
          title="Database Explorer" 
          subtitle="Direct database insight" 
          Icon={Database} 
        />
        <AdminListItem 
          title="Translations (CMS)" 
          subtitle="Update keys across locales" 
          Icon={Globe} 
        />
        <AdminListItem 
          title="System Metrics" 
          subtitle="Performance & Sentry logs" 
          Icon={BarChart3} 
        />

        <View className="mt-10 p-8 bg-gray-50 dark:bg-gray-900 rounded-[40px] items-center">
            <Text className="text-gray-400 font-bold mb-2">Build Version</Text>
            <Text className="text-gray-900 dark:text-white font-black text-xl">v1.2.4-stable</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function AdminListItem({ title, subtitle, Icon }) {
  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      className="flex-row items-center p-6 bg-white dark:bg-gray-900 rounded-[32px] mb-5 shadow-sm border border-gray-100 dark:border-gray-800"
    >
      <View className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl mr-5">
        <Icon size={24} color="#3b82f6" />
      </View>
      <View className="flex-1">
        <Text className="text-gray-900 dark:text-white font-extrabold text-lg">{title}</Text>
        <Text className="text-gray-500 dark:text-gray-400 text-sm mt-1">{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}
