import React from 'react';

import { Pressable } from 'react-native';

import { Tabs, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { useColorScheme } from 'nativewind';
import { useTranslation } from 'react-i18next';

import { useSobrietyModule } from '@/src/hooks/useSobrietyModule';

export default function TabLayout() {
  const { colorScheme } = useColorScheme();
  const router = useRouter();
  const { t } = useTranslation();
  const sobrietyModuleOn = useSobrietyModule();
  const isDark = colorScheme === 'dark';

  const activeTint = isDark ? '#FFFFFF' : '#0A0A0A';
  const inactiveTint = isDark ? '#555555' : '#737373';
  const tabBarBg = isDark ? '#000000' : '#FFFFFF';
  const borderColor = isDark ? 'transparent' : '#E5E5E5';
  const headerBg = isDark ? '#000000' : '#FFFFFF';
  const headerTint = isDark ? '#FFFFFF' : '#0A0A0A';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeTint,
        tabBarInactiveTintColor: inactiveTint,
        tabBarStyle: {
          backgroundColor: tabBarBg,
          borderTopColor: borderColor,
        },
        headerStyle: {
          backgroundColor: headerBg,
        },
        headerTintColor: headerTint,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.session'),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'timer', android: 'timer', web: 'timer' }}
              tintColor={color}
              size={24}
            />
          ),
          headerRight: () => (
            <Pressable onPress={() => router.push('/settings')} style={{ marginRight: 16 }}>
              <SymbolView
                name={{ ios: 'gearshape', android: 'settings', web: 'settings' }}
                tintColor={headerTint}
                size={22}
              />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: t('tabs.journal'),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'pencil.and.list.clipboard', android: 'edit_note', web: 'edit' }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="help"
        options={{
          title: t('tabs.help'),
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'heart', android: 'favorite', web: 'favorite' }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="sobriety"
        options={{
          title: t('tabs.sobriety'),
          // A null href keeps the tab out of the bar.
          href: sobrietyModuleOn ? undefined : null,
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'leaf', android: 'eco', web: 'eco' }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="knowledge"
        options={{
          title: t('tabs.knowledge'),
          // Hidden until there is content to read.
          href: null,
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'book', android: 'book', web: 'book' }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
