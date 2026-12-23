import React from 'react';

import { useTranslation } from 'react-i18next';

import { Button } from '@/src/components/ui/button';
import { Text } from '@/src/components/ui/text';
import { PAUSE_MINUTES } from '@/src/models/session';

export function PauseButton({ onPress }: { onPress: () => void }) {
  const { t } = useTranslation();

  return (
    <Button variant="outline" onPress={onPress}>
      <Text>{t('session.pause.start', { minutes: PAUSE_MINUTES })}</Text>
    </Button>
  );
}
