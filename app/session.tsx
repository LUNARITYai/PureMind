import React, { useState } from 'react';

import { ScrollView } from 'react-native';

import { ActiveSession } from '@/src/components/session/ActiveSession';
import { FocusSetup } from '@/src/components/session/FocusSetup';
import { SessionEnding } from '@/src/components/session/SessionEnding';
import { useSessionClock } from '@/src/hooks/useSessionClock';
import { useSessionHydrated } from '@/src/hooks/useSessionHydrated';
import { useSessionStore } from '@/src/stores/useSessionStore';

export default function SessionScreen() {
  const hydrated = useSessionHydrated();
  const activeSession = useSessionStore((s) => s.activeSession);
  const lastSession = useSessionStore((s) => s.sessions[0]);
  const now = useSessionClock(activeSession?.id);

  // The ending is shown only for a Session this screen has seen running.
  const [watchedId, setWatchedId] = useState<string | null>(null);
  if (activeSession && activeSession.id !== watchedId) setWatchedId(activeSession.id);
  const ended = !activeSession && lastSession?.id === watchedId ? lastSession : null;

  const content = () => {
    if (activeSession) return <ActiveSession session={activeSession} now={now} />;
    if (ended?.outcome) {
      return <SessionEnding outcome={ended.outcome} onDone={() => setWatchedId(null)} />;
    }
    return <FocusSetup />;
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
