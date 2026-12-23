import { useEffect, useState } from 'react';

import { isSobrietyModuleOn } from '@/src/lib/sobrietyModule';
import { useSettingsStore } from '@/src/stores/useSettingsStore';
import { useTrackerStore } from '@/src/stores/useTrackerStore';

const hasHydrated = () =>
  useSettingsStore.persist.hasHydrated() && useTrackerStore.persist.hasHydrated();

/** Whether the Sobriety module is on; undefined until stored settings and trackers have loaded. */
export function useSobrietyModule(): boolean | undefined {
  const [hydrated, setHydrated] = useState(false);
  const setting = useSettingsStore((s) => s.sobrietyModule);
  const trackers = useTrackerStore((s) => s.trackers);

  useEffect(() => {
    const update = () => setHydrated(hasHydrated());
    const unsubscribeSettings = useSettingsStore.persist.onFinishHydration(update);
    const unsubscribeTrackers = useTrackerStore.persist.onFinishHydration(update);
    update();
    return () => {
      unsubscribeSettings();
      unsubscribeTrackers();
    };
  }, []);

  return hydrated ? isSobrietyModuleOn(setting, trackers) : undefined;
}
