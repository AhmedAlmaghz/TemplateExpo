import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useColorScheme } from 'nativewind';
import { useSettingsStore } from '../store/settingsStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme, setColorScheme } = useColorScheme();
  const theme = useSettingsStore((state) => state.theme);

  useEffect(() => {
    if (theme === 'system') {
      setColorScheme(undefined); // undefined or 'system' depends on NativeWind version
    } else {
      setColorScheme(theme);
    }
  }, [theme]);

  return (
    <View style={{ flex: 1 }} className={colorScheme === 'dark' ? 'dark bg-background-dark' : 'bg-background-light'}>
      {children}
    </View>
  );
}
