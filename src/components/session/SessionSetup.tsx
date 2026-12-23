import React, { useState } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { FocusSetup } from '@/src/components/session/FocusSetup';
import { OptionRow } from '@/src/components/session/OptionRow';
import { PauseButton } from '@/src/components/session/PauseButton';
import { RelaxSetup } from '@/src/components/session/RelaxSetup';
import { Separator } from '@/src/components/ui/separator';
import { Text } from '@/src/components/ui/text';
import { PAUSE_MINUTES } from '@/src/models/session';
import { useSessionStore } from '@/src/stores/useSessionStore';

export function SessionSetup() {
  const { t } = useTranslation();
  const startSession = useSessionStore((s) => s.startSession);

  const [kind, setKind] = useState<'focus' | 'relax'>('focus');

  return (
    <View>
      <PauseButton onPress={() => startSession({ kind: 'pause', plannedMinutes: PAUSE_MINUTES })} />
      <Text className="text-sm text-muted-foreground text-center mt-2">
        {t('session.pause.description')}
      </Text>

      <Separator className="my-8" />

      <OptionRow
        label={t('session.kind')}
        options={[
          { value: 'focus', label: t('session.focus.heading') },
          { value: 'relax', label: t('session.relax.heading') },
        ]}
        value={kind}
        onChange={setKind}
      />
      <View className="mt-6">{kind === 'focus' ? <FocusSetup /> : <RelaxSetup />}</View>
    </View>
  );
}
