import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { User, Mail, Shield, Save, Camera } from 'lucide-react-native';
import { useNotifStore } from '../store/notifStore';

export function ProfileScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const addNotif = useNotifStore((state) => state.addNotification);
  const [name, setName] = React.useState(user?.user_metadata?.full_name || '');
  const [loading, setLoading] = React.useState(false);

  const handleSave = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        addNotif("Profile updated successfully!", "success");
        setLoading(false);
    }, 1500);
  };

  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      <Header title={t('common.profile')} />
      <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
        <View className="items-center mb-10">
          <View className="relative">
            <View className="w-32 h-32 rounded-[45px] bg-blue-50 dark:bg-blue-900/30 items-center justify-center border-4 border-gray-50 dark:border-gray-900 shadow-2xl">
                <User size={60} color="#3b82f6" />
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 p-3 bg-blue-600 rounded-2xl border-4 border-white dark:border-gray-950">
                <Camera size={20} color="#fff" />
            </TouchableOpacity>
          </View>
          
          <Text className="mt-6 text-3xl font-black text-gray-900 dark:text-white text-center">
            {user?.user_metadata?.full_name || 'Standard User'}
          </Text>
          <View className="mt-3 px-5 py-2 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
            <Text className="text-gray-400 font-black uppercase tracking-tighter text-xs">Premium Access</Text>
          </View>
        </View>

        <View className="space-y-2">
          <Input 
            label="Full Name" 
            placeholder="Enter your name"
            value={name} 
            onChangeText={setName} 
            leftIcon={User} 
          />
          <Input 
            label="Email Address" 
            value={user?.email} 
            editable={false} 
            leftIcon={Mail} 
            containerClassName="opacity-70"
          />
        </View>

        <View className="bg-amber-50 dark:bg-amber-900/10 p-6 rounded-[32px] mt-8 flex-row items-center border border-amber-100 dark:border-amber-900/20">
            <Shield size={24} color="#f59e0b" />
            <Text className="ml-4 text-amber-900/70 dark:text-amber-200/70 font-bold leading-5 flex-1">
                Your email is verified and protected by Supabase.
            </Text>
        </View>

        <Button 
          title="Update Account" 
          onPress={handleSave} 
          isLoading={loading}
          leftIcon={Save} 
          className="mt-10 shadow-xl shadow-blue-500/20" 
        />
        
        <View className="h-20" />
      </ScrollView>
    </View>
  );
}
