import AsyncStorage from '@react-native-async-storage/async-storage';

import { useSessionStore } from '@/src/stores/useSessionStore';

const NOON = new Date('2026-03-01T12:00:00.000Z');

beforeEach(() => {
  jest.useFakeTimers({ now: NOON });
  useSessionStore.setState({ activeSession: null, sessions: [] });
});

afterEach(() => {
  jest.useRealTimers();
});

describe('startSession', () => {
  it('records an active focus Session starting now, without a task', () => {
    const id = useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 25 });

    expect(useSessionStore.getState().activeSession).toEqual({
      id,
      kind: 'focus',
      plannedMinutes: 25,
      startedAt: '2026-03-01T12:00:00.000Z',
      endedAt: null,
      outcome: null,
    });
  });
});

describe('task and first step', () => {
  it('keeps a trimmed task and first step', () => {
    useSessionStore.getState().startSession({
      kind: 'focus',
      plannedMinutes: 2,
      taskTitle: '  Reply to Sam ',
      firstStep: ' Open the message ',
    });

    const { activeSession } = useSessionStore.getState();
    expect(activeSession?.taskTitle).toBe('Reply to Sam');
    expect(activeSession?.firstStep).toBe('Open the message');
  });

  it('leaves out a blank task and a first step that has no task', () => {
    useSessionStore
      .getState()
      .startSession({ kind: 'focus', plannedMinutes: 15, taskTitle: '  ', firstStep: 'Stand up' });

    const { activeSession } = useSessionStore.getState();
    expect(activeSession).not.toHaveProperty('taskTitle');
    expect(activeSession).not.toHaveProperty('firstStep');
  });
});

describe('completeDueSession', () => {
  it('leaves a Session active until its planned end', () => {
    useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 2 });
    jest.advanceTimersByTime(2 * 60_000 - 1);

    useSessionStore.getState().completeDueSession();

    expect(useSessionStore.getState().activeSession).not.toBeNull();
    expect(useSessionStore.getState().sessions).toHaveLength(0);
  });

  it('completes at the planned end, however late it is noticed after backgrounding', () => {
    const id = useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 15 });
    jest.setSystemTime(new Date('2026-03-01T14:30:00.000Z'));

    useSessionStore.getState().completeDueSession();

    const { activeSession, sessions } = useSessionStore.getState();
    expect(activeSession).toBeNull();
    expect(sessions).toEqual([
      expect.objectContaining({ id, outcome: 'completed', endedAt: '2026-03-01T12:15:00.000Z' }),
    ]);
  });
});

describe('endSessionEarly', () => {
  it('records the Session as ended early, now', () => {
    useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 45 });
    jest.advanceTimersByTime(10 * 60_000);

    useSessionStore.getState().endSessionEarly();

    const { activeSession, sessions } = useSessionStore.getState();
    expect(activeSession).toBeNull();
    expect(sessions[0]).toMatchObject({
      outcome: 'ended_early',
      endedAt: '2026-03-01T12:10:00.000Z',
    });
  });

  it('records completed when the planned end has already passed', () => {
    useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 2 });
    jest.setSystemTime(new Date('2026-03-01T12:05:00.000Z'));

    useSessionStore.getState().endSessionEarly();

    expect(useSessionStore.getState().sessions[0]).toMatchObject({
      outcome: 'completed',
      endedAt: '2026-03-01T12:02:00.000Z',
    });
  });
});

describe('one active Session', () => {
  it('does not start a second Session while one is active', () => {
    const first = useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 25 });

    const second = useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 2 });

    expect(second).toBeNull();
    expect(useSessionStore.getState().activeSession?.id).toBe(first);
    expect(useSessionStore.getState().sessions).toHaveLength(0);
  });

  it('completes an overdue Session before starting the next', () => {
    const first = useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 2 });
    jest.setSystemTime(new Date('2026-03-01T13:00:00.000Z'));

    const second = useSessionStore.getState().startSession({ kind: 'focus', plannedMinutes: 15 });

    expect(useSessionStore.getState().activeSession?.id).toBe(second);
    expect(useSessionStore.getState().sessions[0]).toMatchObject({
      id: first,
      outcome: 'completed',
    });
  });
});

describe('restore after a restart', () => {
  const stored = {
    id: 'stored-session',
    kind: 'focus',
    plannedMinutes: 25,
    startedAt: '2026-03-01T12:00:00.000Z',
    endedAt: null,
    outcome: null,
  };

  async function restartAt(time: string) {
    await AsyncStorage.setItem(
      'puremind:sessions',
      JSON.stringify({ state: { activeSession: stored, sessions: [] }, version: 1 }),
    );
    jest.setSystemTime(new Date(time));
    await useSessionStore.persist.rehydrate();
  }

  it('restores the Session when time remains', async () => {
    await restartAt('2026-03-01T12:20:00.000Z');

    expect(useSessionStore.getState().activeSession).toEqual(stored);
  });

  it('completes the Session at its planned end when that has passed', async () => {
    await restartAt('2026-03-02T08:00:00.000Z');

    const { activeSession, sessions } = useSessionStore.getState();
    expect(activeSession).toBeNull();
    expect(sessions).toEqual([
      { ...stored, outcome: 'completed', endedAt: '2026-03-01T12:25:00.000Z' },
    ]);
  });
});
