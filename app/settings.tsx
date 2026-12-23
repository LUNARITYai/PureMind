import React from 'react';

import { ScrollView, View, Pressable } from 'react-native';

import { useTranslation } from 'react-i18next';

import { OptionRow } from '@/src/components/session/OptionRow';
import { Text } from '@/src/components/ui/text';
import { useSobrietyModule } from '@/src/hooks/useSobrietyModule';
import { cn } from '@/src/lib/utils';
import { useSettingsStore } from '@/src/stores/useSettingsStore';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const currentTheme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const sobrietyModuleOn = useSobrietyModule();
  const setSobrietyModule = useSettingsStore((s) => s.setSobrietyModule);

  const themeOptions = ['system', 'light', 'dark'] as const;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="p-6 pb-12">
      <Text className="text-2xl font-semibold mb-4">{t('settings.theme')}</Text>

      <View className="flex-row gap-2 mb-8">
        {themeOptions.map((opt) => (
          <Pressable
            key={opt}
            className={cn(
              'flex-1 items-center rounded-xl border p-4',
              currentTheme === opt ? 'bg-primary border-primary' : 'bg-card border-border',
            )}
            onPress={() => setTheme(opt)}
          >
            <Text
              className={cn(
                'text-base',
                currentTheme === opt ? 'text-primary-foreground font-semibold' : 'text-foreground',
              )}
            >
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text className="text-2xl font-semibold mb-2">{t('settings.sobrietyModule.heading')}</Text>
      <Text className="text-muted-foreground mb-4">{t('settings.sobrietyModule.description')}</Text>
      <View className="mb-8">
        {sobrietyModuleOn !== undefined && (
          <OptionRow
            label={t('settings.sobrietyModule.heading')}
            options={[
              { value: 'on', label: t('settings.sobrietyModule.on') },
              { value: 'off', label: t('settings.sobrietyModule.off') },
            ]}
            value={sobrietyModuleOn ? 'on' : 'off'}
            onChange={(value) => setSobrietyModule(value === 'on')}
          />
        )}
      </View>

      <View className="rounded-xl border border-border bg-card p-4">
        <Text className="font-semibold text-muted-foreground">🔒 {t('settings.privacy')}</Text>
      </View>
    </ScrollView>
  );
}
