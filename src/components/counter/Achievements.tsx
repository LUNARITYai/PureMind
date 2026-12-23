import React from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Text } from '@/src/components/ui/text';
import { cn } from '@/src/lib/utils';
import { ACHIEVEMENTS } from '@/src/models/achievement';
import { useAchievementStore } from '@/src/stores/useAchievementStore';

export function Achievements() {
  const { t } = useTranslation();
  const earned = useAchievementStore((s) => s.earned);

  return (
    <View>
      <Text className="text-2xl font-semibold mb-4">{t('sobriety.achievements')}</Text>

      <View className="flex-row flex-wrap gap-2">
        {ACHIEVEMENTS.map((achievement) => {
          const isEarned = earned.includes(achievement.id);
          return (
            <View
              key={achievement.id}
              className={cn(
                'w-[48%] items-center rounded-xl border p-4',
                isEarned ? 'bg-primary/10 border-primary' : 'bg-card border-border',
              )}
            >
              <View
                className={cn(
                  'w-12 h-12 rounded-full items-center justify-center',
                  isEarned ? 'bg-primary' : 'bg-border',
                )}
              >
                {isEarned && <Text className="text-xl">⭐</Text>}
              </View>
              <Text
                className={cn(
                  'text-sm text-center mt-1',
                  isEarned ? 'font-semibold' : 'text-muted-foreground',
                )}
                numberOfLines={2}
              >
                {achievement.title}
              </Text>
              <Text className="text-xs text-muted-foreground text-center">
                {achievement.description}
              </Text>
              <Text className="text-xs text-muted-foreground text-center mt-1">
                {isEarned ? t('sobriety.earned') : t('sobriety.onYourWay')}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
