import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type ThemeMode = 'light' | 'dark' | 'system';
type Locale = 'en' | 'pl';
export type SobrietyModuleSetting = 'not_chosen' | 'on' | 'off';

interface SettingsState {
  theme: ThemeMode;
  locale: Locale;
  notificationsEnabled: boolean;
  dailyCheckInReminder: string | null; // "HH:mm" or null
  hasCompletedOnboarding: boolean;
  sobrietyModule: SobrietyModuleSetting;
  setTheme: (theme: ThemeMode) => void;
  setLocale: (locale: Locale) => void;
  setNotifications: (enabled: boolean) => void;
  setDailyReminder: (time: string | null) => void;
  completeOnboarding: () => void;
  setSobrietyModule: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      locale: 'en',
      notificationsEnabled: false,
      dailyCheckInReminder: null,
      hasCompletedOnboarding: false,
      sobrietyModule: 'not_chosen',

      setTheme: (theme) => set({ theme }),
      setLocale: (locale) => set({ locale }),
      setNotifications: (enabled) => set({ notificationsEnabled: enabled }),
      setDailyReminder: (time) => set({ dailyCheckInReminder: time }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      setSobrietyModule: (enabled) => set({ sobrietyModule: enabled ? 'on' : 'off' }),
    }),
    {
      name: 'puremind:settings',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    },
  ),
);
