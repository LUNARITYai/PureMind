import { useEffect, useState } from 'react';

import { AppState } from 'react-native';

import { useSessionStore } from '@/src/stores/useSessionStore';

/** The current time while a Session is active. Completes the Session once it is due. */
export function useSessionClock(activeSessionId: string | undefined): number {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!activeSessionId) return;

    const tick = () => {
      setNow(Date.now());
      useSessionStore.getState().completeDueSession();
    };
    tick();

    const interval = setInterval(tick, 1000);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') tick();
    });

    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, [activeSessionId]);

  return now;
}
