import React from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Mail, Lock, User, UserPlus, ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../services/supabaseClient';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
          },
        },
      });
      if (error) throw error;
      Alert.alert('Success', 'Check your email for verification!');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white dark:bg-gray-950"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-6 justify-center">
        <TouchableOpacity 
          className="mb-8 p-3 w-12 items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-2xl" 
          onPress={() => router.back()}
        >
          <ChevronLeft size={24} color="#3b82f6" />
        </TouchableOpacity>

        <View className="mb-10">
          <Text className="text-5xl font-black text-gray-900 dark:text-white mb-3">
            {t('common.register')}
          </Text>
          <Text className="text-gray-500 text-xl font-medium">
            Join our premium community
          </Text>
        </View>

        <View className="space-y-4">
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={value}
                onChangeText={onChange}
                error={errors.fullName?.message}
                leftIcon={User}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <Input
                label={t('auth.email')}
                placeholder="you@email.com"
                value={value}
                onChangeText={onChange}
                error={errors.email?.message}
                leftIcon={Mail}
                keyboardType="email-address"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label={t('auth.password')}
                placeholder="••••••••"
                secureTextEntry
                value={value}
                onChangeText={onChange}
                error={errors.password?.message}
                leftIcon={Lock}
              />
            )}
          />
        </View>

        <Button
          title={t('auth.signUp')}
          onPress={handleSubmit(onSubmit)}
          isLoading={loading}
          leftIcon={UserPlus}
          className="mt-8 shadow-xl shadow-blue-500/30"
        />

        <TouchableOpacity 
          className="mt-10 items-center" 
          onPress={() => router.back()}
        >
          <Text className="text-blue-500 font-bold text-base underline decoration-2">
            {t('auth.alreadyHaveAccount')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
