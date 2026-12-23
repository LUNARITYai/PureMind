import { type Tracker } from '@/src/models/tracker';
import { type SobrietyModuleSetting } from '@/src/stores/useSettingsStore';

/** Only meaningful once settings and trackers have hydrated. */
export function isSobrietyModuleOn(setting: SobrietyModuleSetting, trackers: Tracker[]): boolean {
  if (setting !== 'not_chosen') return setting === 'on';
  return trackers.length > 0;
}
