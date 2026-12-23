import AsyncStorage from '@react-native-async-storage/async-storage';

import { isSobrietyModuleOn } from '@/src/lib/sobrietyModule';
import { useAchievementStore } from '@/src/stores/useAchievementStore';
import { useJournalStore } from '@/src/stores/useJournalStore';
import { useSettingsStore } from '@/src/stores/useSettingsStore';
import { useTrackerStore } from '@/src/stores/useTrackerStore';

const moduleOn = () =>
  isSobrietyModuleOn(
    useSettingsStore.getState().sobrietyModule,
    useTrackerStore.getState().trackers,
  );

const addTracker = () =>
  useTrackerStore.getState().addTracker('alcohol', '2026-01-01T00:00:00.000Z');

beforeEach(() => {
  useSettingsStore.setState({ sobrietyModule: 'not_chosen' });
  useTrackerStore.setState({ trackers: [], primaryTrackerId: null });
});

describe('not chosen', () => {
  it('is the default, and resolves to off without a tracker', () => {
    expect(useSettingsStore.getInitialState().sobrietyModule).toBe('not_chosen');
    expect(moduleOn()).toBe(false);
  });

  it('resolves to on when a tracker exists', () => {
    addTracker();

    expect(moduleOn()).toBe(true);
  });
});

describe('an explicit choice', () => {
  it('stays off although a tracker exists', () => {
    addTracker();

    useSettingsStore.getState().setSobrietyModule(false);

    expect(moduleOn()).toBe(false);
  });

  it('stays on without a tracker', () => {
    useSettingsStore.getState().setSobrietyModule(true);

    expect(moduleOn()).toBe(true);
  });
});

// Stored data as the app wrote it before the module setting existed.
const STORED = {
  'puremind:settings': {
    theme: 'dark',
    locale: 'en',
    notificationsEnabled: false,
    dailyCheckInReminder: null,
    hasCompletedOnboarding: false,
  },
  'puremind:trackers': {
    trackers: [
      {
        id: 'tracker-1',
        type: 'alcohol',
        startDate: '2026-01-01T00:00:00.000Z',
        resets: [],
        createdAt: '2026-01-01T00:00:00.000Z',
        isArchived: false,
      },
    ],
    primaryTrackerId: 'tracker-1',
  },
  'puremind:journal': {
    entries: [
      {
        id: 'entry-1',
        date: '2026-01-02T00:00:00.000Z',
        mood: 4,
        cravingIntensity: 3,
        triggers: ['stress'],
        notes: 'A quiet day',
        createdAt: '2026-01-02T00:00:00.000Z',
      },
    ],
  },
  'puremind:achievements': { earned: ['day_1'], newlyEarned: ['day_1'] },
};

const STORES = {
  'puremind:settings': useSettingsStore,
  'puremind:trackers': useTrackerStore,
  'puremind:journal': useJournalStore,
  'puremind:achievements': useAchievementStore,
};

async function hydrateStoredData() {
  for (const [key, state] of Object.entries(STORED)) {
    await AsyncStorage.setItem(key, JSON.stringify({ state, version: 1 }));
  }
  for (const store of Object.values(STORES)) await store.persist.rehydrate();
}

const expectStoredDataIntact = () => {
  for (const [key, state] of Object.entries(STORED)) {
    expect(STORES[key as keyof typeof STORES].getState()).toMatchObject(state);
  }
};

describe('existing data', () => {
  it('hydrates without loss under the same keys and turns the module on', async () => {
    await hydrateStoredData();

    expectStoredDataIntact();
    expect(useSettingsStore.getState().sobrietyModule).toBe('not_chosen');
    expect(moduleOn()).toBe(true);
  });

  it('is unchanged by turning the module off and on again', async () => {
    await hydrateStoredData();

    useSettingsStore.getState().setSobrietyModule(false);
    expectStoredDataIntact();
    useSettingsStore.getState().setSobrietyModule(true);
    expectStoredDataIntact();
  });

  it('keeps an explicit choice after a restart', async () => {
    await hydrateStoredData();
    useSettingsStore.getState().setSobrietyModule(false);

    await useSettingsStore.persist.rehydrate();

    expect(moduleOn()).toBe(false);
  });
});
