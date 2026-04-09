import React from 'react';
import { View, Text, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../store/settingsStore';
import { Header } from '../components/Header';
import { Moon, Languages, Bell, ChevronRight, CircleHelp, Info, ArrowRightLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export function SettingsScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { theme, setTheme, language, setLanguage } = useSettingsStore();

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
  };

  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      <Header title={t('common.settings')} />
      <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
        <Text className="text-gray-400 font-black uppercase tracking-widest text-[10px] mb-5 ml-2">Display Preference</Text>
        
        <SettingsItem 
          label="Dark Mode" 
          Icon={Moon} 
          rightElement={
             <Switch 
               value={theme === 'dark'} 
               onValueChange={(val) => setTheme(val ? 'dark' : 'light')} 
               trackColor={{ false: '#f1f5f9', true: '#3b82f6' }}
               thumbColor="#fff"
             />
          }
        />

        <SettingsItem 
          label="Change Language" 
          Icon={ArrowRightLeft} 
          onPress={toggleLanguage}
          rightElement={
            <View className="flex-row items-center bg-white dark:bg-black px-4 py-2 rounded-xl">
              <Text className="text-blue-600 font-black mr-2 uppercase text-xs">{language === 'ar' ? 'العربية' : 'English'}</Text>
              <Languages size={14} color="#3b82f6" />
            </View>
          }
        />

        <Text className="text-gray-400 font-black uppercase tracking-widest text-[10px] mt-10 mb-5 ml-2">Support & Info</Text>

        <SettingsItem 
          label="Help Center" 
          Icon={CircleHelp} 
          onPress={() => router.push('/(app)/help')}
          rightElement={<ChevronRight size={18} color="#94a3b8" />}
        />

        <SettingsItem 
          label="About Software" 
          Icon={Info} 
          onPress={() => router.push('/(app)/about')}
          rightElement={<ChevronRight size={18} color="#94a3b8" />}
        />

        <View className="mt-12 items-center bg-gray-50 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-800 p-10 rounded-[45px]">
            <Text className="text-gray-400 font-bold mb-1">Premium Scaffold</Text>
            <Text className="text-gray-300 dark:text-gray-700 font-black text-xs">BUILD 2026.04.09</Text>
        </View>
        <View className="h-20" />
      </ScrollView>
    </View>
  );
}

function SettingsItem({ label, Icon, rightElement, onPress }) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
      className="flex-row items-center justify-between p-7 bg-gray-50 dark:bg-gray-900 rounded-[35px] mb-5 border border-gray-100 dark:border-gray-800"
    >
      <View className="flex-row items-center">
        <View className="p-4 bg-white dark:bg-gray-950 rounded-2xl mr-5 shadow-sm">
          <Icon size={24} color="#3b82f6" />
        </View>
        <Text className="text-gray-900 dark:text-white font-black text-xl">{label}</Text>
      </View>
      {rightElement}
    </TouchableOpacity>
  );
}
