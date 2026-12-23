import React, { useState } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { LengthPicker } from '@/src/components/session/LengthPicker';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Text } from '@/src/components/ui/text';
import { FOCUS_MINUTES } from '@/src/models/session';
import { useSessionStore } from '@/src/stores/useSessionStore';

export function FocusSetup() {
  const { t } = useTranslation();
  const startSession = useSessionStore((s) => s.startSession);

  const [minutes, setMinutes] = useState<number>(25);
  const [taskTitle, setTaskTitle] = useState('');
  const [firstStep, setFirstStep] = useState('');

  return (
    <View>
      <LengthPicker options={FOCUS_MINUTES} value={minutes} onChange={setMinutes} />

      <Text className="text-sm text-muted-foreground mt-6 mb-2">{t('session.focus.task')}</Text>
      <Input aria-label={t('session.focus.task')} value={taskTitle} onChangeText={setTaskTitle} />

      {taskTitle.trim() !== '' && (
        <>
          <Text className="text-sm text-muted-foreground mt-4 mb-2">
            {t('session.focus.firstStep')}
          </Text>
          <Input
            aria-label={t('session.focus.firstStep')}
            value={firstStep}
            onChangeText={setFirstStep}
          />
        </>
      )}

      <Button
        className="mt-8"
        onPress={() =>
          startSession({ kind: 'focus', plannedMinutes: minutes, taskTitle, firstStep })
        }
      >
        <Text>{t('session.start')}</Text>
      </Button>
    </View>
  );
}
