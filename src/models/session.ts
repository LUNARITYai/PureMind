export type SessionKind = 'focus' | 'relax' | 'pause';

export type SessionOutcome = 'completed' | 'ended_early';

export interface Session {
  id: string;
  kind: SessionKind;
  plannedMinutes: number;
  startedAt: string; // ISO 8601
  endedAt: string | null;
  outcome: SessionOutcome | null;
  taskTitle?: string; // focus only
  firstStep?: string; // focus only, never without a task
}

export function getPlannedEnd(session: Session): number {
  return new Date(session.startedAt).getTime() + session.plannedMinutes * 60_000;
}

export const FOCUS_MINUTES = [2, 15, 25, 45] as const;
export const RELAX_MINUTES = [5, 15, 30] as const;
export const PAUSE_MINUTES = 3;

const INHALE_SECONDS = 4;
const EXHALE_SECONDS = 6;

export interface Breath {
  phase: 'in' | 'out';
  second: number; // 1-based, within the phase
  seconds: number; // length of the phase
}

/** Where a pause is in its breathing cycle, derived from timestamps like the time left. */
export function getBreath(session: Session, now: number): Breath {
  const elapsed = Math.max(0, Math.floor((now - new Date(session.startedAt).getTime()) / 1000));
  const position = elapsed % (INHALE_SECONDS + EXHALE_SECONDS);
  return position < INHALE_SECONDS
    ? { phase: 'in', second: position + 1, seconds: INHALE_SECONDS }
    : { phase: 'out', second: position - INHALE_SECONDS + 1, seconds: EXHALE_SECONDS };
}

/** Time left in milliseconds, derived from timestamps so backgrounding cannot skew it. */
export function getRemainingMs(session: Session, now: number): number {
  const planned = session.plannedMinutes * 60_000;
  return Math.min(planned, Math.max(0, getPlannedEnd(session) - now));
}
