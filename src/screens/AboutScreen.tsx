import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Header } from '../components/Header';
import { Rocket, ShieldCheck, Zap, Heart } from 'lucide-react-native';

export function AboutScreen() {
  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      <Header title="About" />
      <ScrollView className="flex-1 p-10" showsVerticalScrollIndicator={false}>
        <View className="items-center mb-16">
            <View className="p-10 bg-blue-600 rounded-[55px] shadow-3xl shadow-blue-500/50">
                <Rocket size={70} color="#fff" />
            </View>
            <Text className="mt-10 text-5xl font-black text-gray-900 dark:text-white text-center">Premium Expo</Text>
            <Text className="text-blue-500 font-black text-xl mt-3 uppercase tracking-widest">Version 2.0.0</Text>
        </View>

        <View className="space-y-4">
            <FeatureBox 
                title="Ultra Fast" 
                desc="Optimized for performance with low-latency UI logic and efficient state management." 
                Icon={Zap} 
                color="#6366f1" 
            />
            <FeatureBox 
                title="Highly Secure" 
                desc="Powered by Supabase and industry-standard authentication procedures." 
                Icon={ShieldCheck} 
                color="#10b981" 
            />
            <FeatureBox 
                title="User Centric" 
                desc="Designed with passion and modern aesthetics to ensure a high quality UX." 
                Icon={Heart} 
                color="#f43f5e" 
            />
        </View>

        <View className="mt-20 mb-20 items-center">
            <Text className="text-gray-300 dark:text-gray-800 font-black text-xs uppercase tracking-tighter">Developed with ❤️ for the Expo Community</Text>
            <Text className="text-gray-200 dark:text-gray-900 font-bold mt-2">© 2026 PREMIUM SCAFFOLDING</Text>
        </View>
        <View className="h-10" />
      </ScrollView>
    </View>
  );
}

function FeatureBox({ title, desc, Icon, color }) {
    return (
        <View className="flex-row items-start p-8 bg-gray-50 dark:bg-gray-900 rounded-[45px] border border-gray-100 dark:border-gray-800 mb-6">
            <View style={{ backgroundColor: `${color}15` }} className="p-5 rounded-3xl mr-6">
                <Icon size={32} color={color} />
            </View>
            <View className="flex-1">
                <Text className="text-2xl font-black text-gray-900 dark:text-white mb-3">{title}</Text>
                <Text className="text-gray-500 dark:text-gray-400 leading-6 font-bold text-base">{desc}</Text>
            </View>
        </View>
    );
}
