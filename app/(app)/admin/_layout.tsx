import { Stack, Redirect } from 'expo-router';
import { useAuthStore } from '../../../src/store/authStore';

export default function AdminLayout() {
  const role = useAuthStore((state) => state.role);

  // Strictly enforce admin role for all sub-routes
  if (role !== 'admin') {
    return <Redirect href="/(app)" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
