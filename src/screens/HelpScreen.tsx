import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Header } from '../components/Header';
import { MessageCircle, Mail, Phone, ChevronDown, ChevronUp, LifeBuoy } from 'lucide-react-native';

export function HelpScreen() {
    return (
        <View className="flex-1 bg-white dark:bg-gray-950">
            <Header title="Help & Support" />
            <ScrollView className="flex-1 p-8" showsVerticalScrollIndicator={false}>
                <View className="items-center mt-4 mb-20">
                    <View className="p-8 bg-emerald-500 rounded-[50px] shadow-2xl shadow-emerald-500/40">
                        <LifeBuoy size={60} color="#fff" />
                    </View>
                    <Text className="mt-10 text-4xl font-black text-gray-900 dark:text-white text-center">How can we help?</Text>
                    <Text className="text-gray-400 font-bold text-lg mt-3 text-center">We usually respond within 24 hours.</Text>
                </View>

                <View className="flex-row justify-between mb-16">
                    <ContactMethod Icon={MessageCircle} label="Chat" color="#3b82f6" />
                    <ContactMethod Icon={Mail} label="Email" color="#10b981" />
                    <ContactMethod Icon={Phone} label="Call" color="#6366f1" />
                </View>

                <Text className="text-2xl font-black text-gray-900 dark:text-white mb-8 ml-2">Frequently Asked Questions</Text>
                
                <FAQItem 
                    question="How do I change my theme?" 
                    answer="You can change the theme from the Settings screen. We support Light, Dark, and System modes." 
                />
                <FAQItem 
                    question="Is my data safe?" 
                    answer="Yes, we use Supabase for authentication and encryption, ensuring your data is stored securely and privately." 
                    initialOpen={true}
                />
                <FAQItem 
                    question="Can I use this app offline?" 
                    answer="Absolutely! The app is designed with a local database to ensure you can access your data anytime, even without internet." 
                />
                
                <View className="h-20" />
            </ScrollView>
        </View>
    );
}

function ContactMethod({ Icon, label, color }) {
    return (
        <TouchableOpacity 
            activeOpacity={0.7}
            className="items-center p-6 bg-gray-50 dark:bg-gray-900 rounded-[40px] w-[31%] border border-gray-100 dark:border-gray-800"
        >
            <View style={{ backgroundColor: `${color}15` }} className="p-5 rounded-2xl mb-4">
                <Icon size={26} color={color} />
            </View>
            <Text className="text-gray-900 dark:text-white font-black text-xs uppercase tracking-tighter">{label}</Text>
        </TouchableOpacity>
    );
}

function FAQItem({ question, answer, initialOpen = false }) {
    const [open, setOpen] = React.useState(initialOpen);
    return (
        <TouchableOpacity 
            onPress={() => setOpen(!open)}
            activeOpacity={0.7}
            className="p-10 bg-gray-50 dark:bg-gray-900 rounded-[50px] mb-6 border border-gray-100 dark:border-gray-800"
        >
            <View className="flex-row items-center justify-between">
                <Text className="text-xl font-black text-gray-900 dark:text-white flex-1 mr-6 leading-7">{question}</Text>
                <View className="p-2 bg-white dark:bg-gray-800 rounded-full">
                    {open ? <ChevronUp size={20} color="#3b82f6" /> : <ChevronDown size={20} color="#3b82f6" />}
                </View>
            </View>
            {open && (
                <Text className="mt-8 text-gray-500 dark:text-gray-400 leading-7 font-bold text-base bg-white dark:bg-gray-950 p-6 rounded-3xl">
                    {answer}
                </Text>
            )}
        </TouchableOpacity>
    );
}
