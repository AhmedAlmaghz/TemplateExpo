import { Stack, Redirect } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';

export default function AppLayout() {
  const session = useAuthStore((state) => state.session);

  // If user is not logged in, redirect to the auth group
  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
