import { useEffect, useState } from 'react';

import { useSessionStore } from '@/src/stores/useSessionStore';

/** False until the stored Session has loaded, so a restored one is not overwritten. */
export function useSessionHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsubscribe = useSessionStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useSessionStore.persist.hasHydrated());
    return unsubscribe;
  }, []);

  return hydrated;
}
