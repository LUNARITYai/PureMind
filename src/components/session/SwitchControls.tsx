import React from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { PauseButton } from '@/src/components/session/PauseButton';
import { Button } from '@/src/components/ui/button';
import { Text } from '@/src/components/ui/text';
import { PAUSE_MINUTES, RELAX_MINUTES, type SessionKind } from '@/src/models/session';
import { useSessionStore } from '@/src/stores/useSessionStore';

/** One tap from a running focus or relax Session to a calmer kind. */
export function SwitchControls({ kind }: { kind: SessionKind }) {
  const { t } = useTranslation();
  const switchSession = useSessionStore((s) => s.switchSession);

  if (kind === 'pause') return null;

  return (
    <View className="mt-10">
      <PauseButton
        onPress={() => switchSession({ kind: 'pause', plannedMinutes: PAUSE_MINUTES })}
      />

      {kind === 'focus' && (
        <>
          <Text className="text-sm text-muted-foreground mt-6 mb-2">
            {t('session.switchToRelax')}
          </Text>
          <View className="flex-row gap-2">
            {RELAX_MINUTES.map((minutes) => (
              <Button
                key={minutes}
                variant="outline"
                className="flex-1"
                aria-label={t('session.relaxFor', { minutes })}
                onPress={() => switchSession({ kind: 'relax', plannedMinutes: minutes })}
              >
                <Text>{t('session.minutes', { minutes })}</Text>
              </Button>
            ))}
          </View>
        </>
      )}
    </View>
  );
}
