import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';
import { useSettingsStore } from '../store/settingsStore';
import { Button } from '../components/Button';
import { LogOut, User, Settings, Bell, LayoutDashboard, ShieldCheck, Moon, Sun } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export function DashboardScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  const signOut = useAuthStore((state) => state.signOut);
  const { theme, setTheme } = useSettingsStore();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-gray-950">
      <View className="bg-white dark:bg-gray-900 px-6 pt-16 pb-8 rounded-b-[40px] shadow-xl shadow-black/5">
        <View className="flex-row items-center justify-between mb-8">
          <View className="flex-1 mr-4">
            <Text className="text-gray-400 font-bold text-lg uppercase tracking-widest">{t('common.welcome')}</Text>
            <Text className="text-4xl font-black text-gray-900 dark:text-white" numberOfLines={1}>
              {user?.user_metadata?.full_name?.split(' ')[0] || 'User'}
            </Text>
          </View>
          <View className="flex-row space-x-3">
            <TouchableOpacity 
              onPress={toggleTheme}
              className="p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl"
            >
              {theme === 'dark' ? <Sun size={24} color="#fbbf24" /> : <Moon size={24} color="#6366f1" />}
            </TouchableOpacity>
            <TouchableOpacity className="p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl">
              <Bell size={24} color="#3b82f6" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="bg-blue-600 p-6 rounded-[32px] flex-row items-center justify-between shadow-lg shadow-blue-500/40">
           <View>
              <Text className="text-blue-100 font-medium mb-1">Current Session</Text>
              <Text className="text-white text-2xl font-bold">Active</Text>
           </View>
           <LayoutDashboard size={40} color="rgba(255,255,255,0.3)" />
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-8" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-black text-gray-900 dark:text-white mb-6">Quick Actions</Text>
        
        <View className="flex-row flex-wrap justify-between">
          <ActionCard title={t('common.profile')} Icon={User} onPress={() => router.push('/(app)/profile')} />
          <ActionCard title={t('common.settings')} Icon={Settings} onPress={() => router.push('/(app)/settings')} />
          {role === 'admin' && (
            <ActionCard 
              title={t('common.admin')} 
              Icon={ShieldCheck} 
              onPress={() => router.push('/(app)/admin')} 
              color="#ef4444" 
            />
          )}
        </View>

        <View className="bg-white dark:bg-gray-900 p-8 rounded-[32px] mt-4 mb-10 shadow-sm border border-gray-100 dark:border-gray-800">
           <Text className="text-xl font-bold text-gray-900 dark:text-white mb-2">Security Notice</Text>
           <Text className="text-gray-500 dark:text-gray-400 leading-6">
              Your account is protected by Supabase Auth and industry-standard encryption.
           </Text>
        </View>

        <Button
          title={t('common.logout')}
          onPress={signOut}
          variant="outline"
          leftIcon={LogOut}
          className="mb-20 border-red-100 dark:border-red-900/20"
          textClassName="text-red-500"
        />
      </ScrollView>
    </View>
  );
}

function ActionCard({ title, Icon, onPress, color = "#3b82f6" }) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.8}
      className="w-[48%] bg-white dark:bg-gray-900 p-7 rounded-[32px] mb-5 shadow-sm border border-gray-100 dark:border-gray-800 items-start"
    >
      <View style={{ backgroundColor: `${color}15` }} className="p-4 rounded-2xl mb-5">
        <Icon size={30} color={color} />
      </View>
      <Text className="text-gray-900 dark:text-white font-extrabold text-xl">{title}</Text>
    </TouchableOpacity>
  );
}
