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

/** Time left in milliseconds, derived from timestamps so backgrounding cannot skew it. */
export function getRemainingMs(session: Session, now: number): number {
  const planned = session.plannedMinutes * 60_000;
  return Math.min(planned, Math.max(0, getPlannedEnd(session) - now));
}
