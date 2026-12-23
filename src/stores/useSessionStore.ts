import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { generateUUID } from '@/src/lib/uuid';
import {
  getPlannedEnd,
  type Session,
  type SessionKind,
  type SessionOutcome,
} from '@/src/models/session';

interface SessionData {
  kind: SessionKind;
  plannedMinutes: number;
  taskTitle?: string;
  firstStep?: string;
}

interface SessionState {
  activeSession: Session | null;
  sessions: Session[]; // ended Sessions, most recent first
  startSession: (data: SessionData) => string | null;
  completeDueSession: () => void;
  endSessionEarly: () => void;
}

function finish(state: SessionState, session: Session, outcome: SessionOutcome, endedAt: number) {
  const ended: Session = { ...session, outcome, endedAt: new Date(endedAt).toISOString() };
  return { activeSession: null, sessions: [ended, ...state.sessions] };
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      activeSession: null,
      sessions: [],

      startSession: (data) => {
        get().completeDueSession();
        if (get().activeSession) return null;
        const id = generateUUID();
        const taskTitle = data.kind === 'focus' ? data.taskTitle?.trim() : undefined;
        const firstStep = taskTitle ? data.firstStep?.trim() : undefined;
        set({
          activeSession: {
            id,
            kind: data.kind,
            plannedMinutes: data.plannedMinutes,
            startedAt: new Date().toISOString(),
            endedAt: null,
            outcome: null,
            ...(taskTitle && { taskTitle }),
            ...(firstStep && { firstStep }),
          },
        });
        return id;
      },

      completeDueSession: () => {
        const session = get().activeSession;
        if (!session || Date.now() < getPlannedEnd(session)) return;
        set((state) => finish(state, session, 'completed', getPlannedEnd(session)));
      },

      endSessionEarly: () => {
        get().completeDueSession();
        const session = get().activeSession;
        if (!session) return;
        set((state) => finish(state, session, 'ended_early', Date.now()));
      },
    }),
    {
      name: 'puremind:sessions',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      onRehydrateStorage: () => (state) => state?.completeDueSession(),
    },
  ),
);
