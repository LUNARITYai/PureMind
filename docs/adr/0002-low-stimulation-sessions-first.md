# Low-stimulation sessions first, sobriety as a module

PureMind began as a sobriety tracker. We are making calm focus, relax and pause sessions its core, for everyone but with neurodivergent people's needs first when needs conflict. Sobriety tracking becomes an optional module, because the calming tools help people whether or not they are in recovery.

## Considered Options

- **Recovery first, with low stimulation as a design standard:** rejected. It matched the existing code, but kept the calming tools inside an app that many people would assume is not for them.
- **Psychoeducation first:** rejected as the core. It remains part of the mission, but the sessions are what people come back to use.
- **A separate Quest client first:** deferred. Few people own a headset, and a second app would duplicate the UI and data. The existing Expo app can also be opened in Quest Browser.

## Consequences

- The sobriety module is off by default for new users and on when a tracker already exists, unless the user has chosen otherwise. Turning it off only hides it.
- Sessions have no streaks, scores or Achievements, so rest does not become a target.
- `packages/core`, a monorepo and WebXR wait until a second client is justified.
- PureMind makes no diagnostic or treatment claims.
