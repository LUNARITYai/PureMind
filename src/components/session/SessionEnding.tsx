import React from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button } from '@/src/components/ui/button';
import { Text } from '@/src/components/ui/text';
import { type SessionOutcome } from '@/src/models/session';

interface SessionEndingProps {
  outcome: SessionOutcome;
  onDone: () => void;
  onCheckIn: () => void;
  /** Present after a pause that interrupted focus. */
  returnOffer?: { onAccept: () => void; onDecline: () => void };
}

export function SessionEnding({ outcome, onDone, onCheckIn, returnOffer }: SessionEndingProps) {
  const { t } = useTranslation();

  return (
    <View aria-live="polite">
      <Text className="text-2xl font-semibold text-center">
        {t(`session.ending.${outcome}.title`)}
      </Text>
      <Text className="text-muted-foreground text-center mt-2">
        {t(`session.ending.${outcome}.message`)}
      </Text>
      {returnOffer ? (
        <>
          <Text className="text-center mt-10">{t('session.returnOffer.question')}</Text>
          <Button variant="outline" className="mt-4" onPress={returnOffer.onAccept}>
            <Text>{t('session.returnOffer.accept')}</Text>
          </Button>
          <Button variant="outline" className="mt-3" onPress={returnOffer.onDecline}>
            <Text>{t('session.returnOffer.decline')}</Text>
          </Button>
        </>
      ) : (
        <Button className="mt-10" onPress={onDone}>
          <Text>{t('session.done')}</Text>
        </Button>
      )}
      <Button variant="ghost" size="sm" className="mt-6 self-center" onPress={onCheckIn}>
        <Text className="font-normal text-muted-foreground">{t('session.checkIn')}</Text>
      </Button>
    </View>
  );
}
