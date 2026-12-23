import React from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { BreathingGuide } from '@/src/components/session/BreathingGuide';
import { SwitchControls } from '@/src/components/session/SwitchControls';
import { Button } from '@/src/components/ui/button';
import { Text } from '@/src/components/ui/text';
import { getBreath, getRemainingMs, type Session } from '@/src/models/session';
import { useSessionStore } from '@/src/stores/useSessionStore';

interface ActiveSessionProps {
  session: Session;
  now: number;
}

export function ActiveSession({ session, now }: ActiveSessionProps) {
  const { t } = useTranslation();
  const endSessionEarly = useSessionStore((s) => s.endSessionEarly);

  const remaining = getRemainingMs(session, now);
  const percent = Math.round((1 - remaining / (session.plannedMinutes * 60_000)) * 100);
  const timeLeft =
    remaining < 60_000
      ? t('session.lessThanAMinute')
      : t('session.minutesLeft', { minutes: Math.ceil(remaining / 60_000) });

  return (
    <View>
      {session.kind !== 'focus' && (
        <Text className="text-2xl font-semibold text-center">
          {t(`session.${session.kind}.heading`)}
        </Text>
      )}
      {session.kind === 'pause' && <BreathingGuide {...getBreath(session, now)} />}
      {session.taskTitle && (
        <Text className="text-2xl font-semibold text-center">{session.taskTitle}</Text>
      )}
      {session.firstStep && (
        <Text className="text-muted-foreground text-center mt-2">
          {t('session.firstStep', { step: session.firstStep })}
        </Text>
      )}

      {/* The bar changes width without animation, so nothing moves or flashes. */}
      <View
        className="h-2 rounded-full bg-border overflow-hidden mt-10"
        role="progressbar"
        aria-label={t('session.progress')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <View className="h-2 bg-foreground" style={{ width: `${percent}%` }} />
      </View>
      <Text className="text-muted-foreground text-center mt-4">{timeLeft}</Text>

      <SwitchControls kind={session.kind} />

      <Button variant="outline" className="mt-10" onPress={endSessionEarly}>
        <Text>{t('session.endEarly')}</Text>
      </Button>
    </View>
  );
}
