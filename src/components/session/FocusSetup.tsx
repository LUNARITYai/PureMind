import React, { useState } from 'react';

import { Pressable, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Text } from '@/src/components/ui/text';
import { cn } from '@/src/lib/utils';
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
      <Text className="text-2xl font-semibold">{t('session.focus.heading')}</Text>

      <View className="flex-row gap-2 mt-4" role="radiogroup">
        {FOCUS_MINUTES.map((option) => (
          <Pressable
            key={option}
            role="radio"
            aria-checked={minutes === option}
            className={cn(
              'flex-1 items-center rounded-xl border py-4',
              minutes === option ? 'bg-primary border-primary' : 'bg-card border-border',
            )}
            onPress={() => setMinutes(option)}
          >
            <Text
              className={cn(
                minutes === option ? 'text-primary-foreground font-semibold' : 'text-foreground',
              )}
            >
              {t('session.minutes', { minutes: option })}
            </Text>
          </Pressable>
        ))}
      </View>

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
