import '../global.css';
import { useEffect } from 'react';

import { View, useColorScheme as useRNColorScheme } from 'react-native';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from 'nativewind';
import { useTranslation } from 'react-i18next';

import 'react-native-reanimated';
import '@/src/i18n';
import { AchievementEvaluationCoordinator } from '@/src/components/AchievementEvaluationCoordinator';
import { useSettingsStore } from '@/src/stores/useSettingsStore';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

const PureMindLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0A0A0A',
    background: '#FFFFFF',
    card: '#FFFFFF',
    text: '#0A0A0A',
    border: '#E5E5E5',
    notification: '#EF4444',
  },
};

const PureMindDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#FFFFFF',
    background: '#000000',
    card: '#000000',
    text: '#FFFFFF',
    border: 'transparent',
    notification: '#EF4444',
  },
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const { t } = useTranslation();
  const systemScheme = useRNColorScheme();
  const themeSetting = useSettingsStore((s) => s.theme);
  const { setColorScheme } = useColorScheme();

  const isDark = themeSetting === 'system' ? systemScheme === 'dark' : themeSetting === 'dark';

  useEffect(() => {
    setColorScheme(isDark ? 'dark' : 'light');
  }, [isDark, setColorScheme]);

  return (
    <View className={isDark ? 'dark flex-1' : 'flex-1'}>
      <ThemeProvider value={isDark ? PureMindDarkTheme : PureMindLightTheme}>
        <AchievementEvaluationCoordinator />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="counter/setup"
            options={{ title: 'New Tracker', presentation: 'modal' }}
          />
          <Stack.Screen name="settings" options={{ title: 'Settings' }} />
          {/* Unlinked until the new navigation exists. No transition, to keep motion low. */}
          <Stack.Screen name="session" options={{ title: t('session.title'), animation: 'none' }} />
        </Stack>
      </ThemeProvider>
    </View>
  );
}
