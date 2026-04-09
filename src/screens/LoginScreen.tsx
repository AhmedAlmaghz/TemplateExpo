import React from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Mail, Lock, LogIn, ChevronRight } from 'lucide-react-native';
import { useAuthStore } from '../store/authStore';
import { useRouter } from 'expo-router';
import { supabase } from '../services/supabaseClient';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [loading, setLoading] = React.useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    try {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (error) throw error;
      setSession(authData.session);
    } catch (error: any) {
      alert(error.message);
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
        <View className="mb-12">
          <Text className="text-5xl font-black text-gray-900 dark:text-white mb-3">
            {t('common.login')}
          </Text>
          <Text className="text-gray-500 text-xl font-medium">
            {t('common.welcome')}
          </Text>
        </View>

        <View className="space-y-4">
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
          title={t('auth.signIn')}
          onPress={handleSubmit(onSubmit)}
          isLoading={loading}
          leftIcon={LogIn}
          className="mt-8 shadow-lg shadow-blue-500/30"
        />

        <View className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-[40px] border border-blue-100 dark:border-blue-900/20">
            <Text className="text-blue-600 dark:text-blue-400 font-extrabold text-center text-[10px] uppercase tracking-widest mb-2">Showcase Mode Active</Text>
            <Text className="text-blue-500 dark:text-blue-300 font-bold text-center text-sm">
                Demo User: admin@scaffold.com / 123456
            </Text>
        </View>

        <TouchableOpacity 
          className="mt-10 flex-row items-center justify-center" 
          onPress={() => router.push('/(auth)/register')}
        >
          <Text className="text-gray-500 font-medium text-base mr-2">
            {t('auth.dontHaveAccount')}
          </Text>
          <ChevronRight size={18} color="#3b82f6" />
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
