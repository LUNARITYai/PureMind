import React from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button } from '@/src/components/ui/button';
import { Text } from '@/src/components/ui/text';
import { type SessionOutcome } from '@/src/models/session';

interface SessionEndingProps {
  outcome: SessionOutcome;
  onDone: () => void;
}

export function SessionEnding({ outcome, onDone }: SessionEndingProps) {
  const { t } = useTranslation();

  return (
    <View aria-live="polite">
      <Text className="text-2xl font-semibold text-center">
        {t(`session.ending.${outcome}.title`)}
      </Text>
      <Text className="text-muted-foreground text-center mt-2">
        {t(`session.ending.${outcome}.message`)}
      </Text>
      <Button className="mt-10" onPress={onDone}>
        <Text>{t('session.done')}</Text>
      </Button>
    </View>
  );
}
