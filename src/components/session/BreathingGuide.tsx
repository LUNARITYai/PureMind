import React from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Text } from '@/src/components/ui/text';
import { cn } from '@/src/lib/utils';
import { type Breath } from '@/src/models/session';

/**
 * A word and one marker per second. Markers fill in place and nothing is animated, so the guide
 * is the same with reduced motion.
 */
export function BreathingGuide({ phase, second, seconds }: Breath) {
  const { t } = useTranslation();

  return (
    <View className="items-center mt-8">
      <Text className="text-3xl font-semibold" aria-live="polite">
        {t(`session.pause.${phase}`)}
      </Text>
      <View className="flex-row gap-3 mt-6" aria-hidden>
        {Array.from({ length: seconds }, (_, index) => (
          <View
            key={index}
            className={cn(
              'h-5 w-5 rounded-full border border-foreground',
              index < second && 'bg-foreground',
            )}
          />
        ))}
      </View>
    </View>
  );
}
