import React, { useState } from 'react';

import { ScrollView } from 'react-native';

import { useRouter } from 'expo-router';

import { ActiveSession } from '@/src/components/session/ActiveSession';
import { SessionEnding } from '@/src/components/session/SessionEnding';
import { SessionSetup } from '@/src/components/session/SessionSetup';
import { useSessionClock } from '@/src/hooks/useSessionClock';
import { useSessionHydrated } from '@/src/hooks/useSessionHydrated';
import { useSessionStore } from '@/src/stores/useSessionStore';

export default function SessionScreen() {
  const router = useRouter();
  const hydrated = useSessionHydrated();
  const activeSession = useSessionStore((s) => s.activeSession);
  const lastSession = useSessionStore((s) => s.sessions[0]);
  const returnOffer = useSessionStore((s) => s.returnOffer);
  const returnToFocus = useSessionStore((s) => s.returnToFocus);
  const declineReturn = useSessionStore((s) => s.declineReturn);
  // A pause ticks faster so each breathing second changes on time.
  const now = useSessionClock(activeSession?.id, activeSession?.kind === 'pause' ? 200 : 1000);

  // The ending is shown for a Session this screen has seen running, or while a return is on offer.
  const [watchedId, setWatchedId] = useState<string | null>(null);
  if (activeSession && activeSession.id !== watchedId) setWatchedId(activeSession.id);
  const ended =
    !activeSession && (returnOffer || lastSession?.id === watchedId) ? lastSession : null;

  const content = () => {
    if (activeSession) return <ActiveSession session={activeSession} now={now} />;
    if (ended?.outcome) {
      const close = () => setWatchedId(null);
      return (
        <SessionEnding
          outcome={ended.outcome}
          onDone={close}
          onCheckIn={() => {
            // A pending return offer stays until it is answered.
            if (!returnOffer) close();
            router.push('/journal/checkin');
          }}
          returnOffer={
            returnOffer
              ? {
                  onAccept: returnToFocus,
                  onDecline: () => {
                    declineReturn();
                    close();
                  },
                }
              : undefined
          }
        />
      );
    }
    return <SessionSetup />;
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="w-full max-w-xl self-center p-6 pb-12"
      keyboardShouldPersistTaps="handled"
    >
      {hydrated && content()}
    </ScrollView>
  );
}
