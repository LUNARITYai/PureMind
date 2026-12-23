import React, { useState } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { LengthPicker } from '@/src/components/session/LengthPicker';
import { Button } from '@/src/components/ui/button';
import { Text } from '@/src/components/ui/text';
import { RELAX_MINUTES } from '@/src/models/session';
import { useSessionStore } from '@/src/stores/useSessionStore';

export function RelaxSetup() {
  const { t } = useTranslation();
  const startSession = useSessionStore((s) => s.startSession);

  const [minutes, setMinutes] = useState<number>(RELAX_MINUTES[0]);

  return (
    <View>
      <LengthPicker options={RELAX_MINUTES} value={minutes} onChange={setMinutes} />
      <Text className="text-muted-foreground mt-6">{t('session.relax.description')}</Text>
      <Button
        className="mt-8"
        onPress={() => startSession({ kind: 'relax', plannedMinutes: minutes })}
      >
        <Text>{t('session.start')}</Text>
      </Button>
    </View>
  );
}
