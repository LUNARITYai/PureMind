# PureMind — Low-Stimulation Focus & Meta Quest MVP Architecture

> **Superseded** by the M0 spec in [issue #6](https://github.com/LUNARITYai/PureMind/issues/6) and [ADR-0002](../adr/0002-low-stimulation-sessions-first.md). Kept for its Quest and WebXR research (section 3). Do not implement its milestones, data model or acceptance criteria.

**Status:** Superseded draft  
**Target repository:** `LUNARITYai/PureMind` (public, `main` @ `5159291`)  
**Date:** 2026-12-23

---

## 1. Current State of `LUNARITYai/PureMind` (Verified Baseline)

Before introducing any new surface, the architecture must align with what already exists in `LUNARITYai/PureMind`:

- **Repository metadata:** Public repo, default branch `main` (protected), last pushed `2026-12-21 06:28 CET`, `0` open issues, `5` closed PRs (trunk-based squash-only workflow per `docs/adr/0001-trunk-based-squash-only.md`).
- **Structure:** Single Expo app (not a monorepo; no `apps/` or `packages/` workspaces yet).
- **Stack:** Expo SDK `~55.0.32`, Expo Router `~55.0.18` (`typedRoutes: true`), React `19.2.0`, React Native `0.83.10`, TypeScript `~5.9.2` (`strict: true`), NativeWind `^4.2.3`, Zustand `^5.0.11`, `@react-native-async-storage/async-storage` `^2.2.0`, `i18next` `^25.8.18` (`src/i18n/en.json`), `date-fns` `^4.1.0`, `react-native-reanimated` `4.2.1`, `react-native-svg` `^15.15.3`.
- **Web support:** `react-dom`, `react-native-web`, and `expo start --web` (Metro static output) are configured in `package.json` and `app.json`, though the UI is mobile-first.
- **Data & privacy posture:** 100% local-first on-device via AsyncStorage. No backend, no auth, no network calls, no analytics, no cloud sync.
- **Existing persisted Zustand stores:**
  - `puremind:trackers` (`src/stores/useTrackerStore.ts`) — `Tracker` (`9` `AddictionType` values including `social_media`, `gaming`, `shopping`), `ResetRecord[]`, `primaryTrackerId`.
  - `puremind:journal` (`src/stores/useJournalStore.ts`) — `JournalEntry` (`mood: 1..5`, `cravingIntensity: 0..10`, `12` `TriggerTag` values, optional `notes`).
  - `puremind:achievements` (`src/stores/useAchievementStore.ts`) — lasting **Achievement** records (per `GLOSSARY.md`, never revoked once earned; avoid calling the record a "Badge").
  - `puremind:settings` (`src/stores/useSettingsStore.ts`) — `theme`, `locale` (`'en' | 'pl'`), `notificationsEnabled`, `dailyCheckInReminder`, `hasCompletedOnboarding`.
- **Clean extraction seam already present:** `src/models/*` (`tracker.ts`, `journal.ts`, `achievement.ts`) and `src/lib/uuid.ts` are pure TypeScript with zero React Native or DOM imports. Only `src/stores/*` couple directly to `AsyncStorage`.
- **Quality gates:** Jest (`jest-expo`, 6 test suites under `src/__tests__/`), ESLint, Prettier, Husky + lint-staged, and GitHub Actions CI (`.github/workflows/ci.yml`) enforcing `typecheck`, `lint`, `format:check`, `test --ci`, and conventional-commit PR titles.

---

## 2. Product Framing: One Core Regulation Loop

Rather than turning PureMind into an unfocused super-app, frame it as a **low-stimulation self-regulation environment** built around a single shared loop:

> **Calm the environment -> Anchor one intention -> Pause impulses -> Transition gently.**

This single loop naturally serves all three target needs without conflicting UX:

1. **ADHD (executive function & starting inertia):** One active task at a time (no cluttered boards), low-friction "2-minute start" entry, visible gentle time progression, and explicit end-of-session transitions.
2. **Autism (sensory predictability & calm):** Zero surprise audio or sudden animations, fixed spatial layout, user-controlled brightness/dimmer and contrast presets, and predictable state changes.
3. **Addiction & impulse protection (existing PureMind core):** Sobriety streak visibility without punitive streak-shaming, plus a fast **Urge / Craving Pause Protocol** (90-second to 3-minute grounding/breathing timer that logs an optional check-in into the existing `JournalEntry` model).

> **Safety & scope disclaimer:** PureMind is a **self-regulation and daily-structure tool**, not medical treatment, clinical therapy, or emergency crisis care. Existing `app/(tabs)/help.tsx` resources remain accessible, and all personal data stays local-first on-device by default.

---

## 3. Meta Quest Browser (2026) Constraints & Architectural Reality

Verified constraints for Meta Quest Browser (Chromium-based on Meta Horizon OS):

1. **Hard constraint — No arbitrary external websites inside immersive WebXR:**
   - An `immersive-vr` or `immersive-ar` session renders to a WebGL/WebGPU framebuffer. It **cannot** host arbitrary third-party HTML/DOM sites (such as `app.t3.codes`, `github.com`, or `linear.app`) as interactive iframes inside a 3D scene (cross-origin `X-Frame-Options` / CSP headers block embedding, and WebXR DOM Overlay is a handheld mobile-AR feature rather than a headset browser compositor).
   - **Implication:** Never attempt to rebuild a browser or IDE inside Three.js.
2. **Two distinct, complementary Quest modes:**
   - **Mode A — 2D Low-Stim Focus PWA (Horizon OS Multi-Window):** Runs in a pinned floating Quest Browser window (resizable up to `2000 x 1200 px`) right beside `app.t3.codes` and GitHub/Linear in passthrough. Works seamlessly with a Bluetooth keyboard/mouse and zero WebGL overhead.
   - **Mode B — Immersive WebXR Calm Space (`immersive-vr` / `immersive-ar`):** Entered intentionally for _browser-free_ focus blocks, sensory decompression, or urge-pause rituals. PureMind owns 100% of the visual and audio field:
     - `immersive-vr`: minimalist low-stim room (matte dark/warm palette, soft horizon, single floating focus cue & breathing orb).
     - `immersive-ar`: transparent clear color over Quest passthrough + optional dimmed vignette overlay to visually quiet a busy room.
3. **WebXR capabilities & ergonomics on Quest:**
   - Supports `immersive-vr`, `immersive-ar` (passthrough, Depth API hit-test, up to 8 persistent anchors per site), controllers, and 25-joint hand tracking (note: **left palm pinch is reserved by Horizon OS** as the system menu/exit gesture — never bind core actions to it).
   - Default refresh rate is 72 fps; use `renderer.xr.setFoveation(1)` to keep GPU load minimal.
   - WebXR requires HTTPS (secure context) and a user gesture to enter immersive mode (unless packaged as an installable Meta WebXR PWA per [Meta Horizon OS WebXR PWA docs](https://developers.meta.com/vr/documentation/web/pwa-webxr-gs/)). Debug remotely via `chrome://inspect`.
4. **Why a standalone Vite client instead of Expo Web for Quest:**
   - Keep `apps/quest` as a thin **Vite + React 19 + Three.js + `@react-three/fiber` + `@react-three/xr` (v6+)** app rather than forcing WebGL/WebXR through Expo's Metro bundler and `react-native-web`. Both apps share pure TypeScript domain logic from `packages/core`.

---

## 4. Target Architecture

```mermaid
flowchart TB
    subgraph Core["packages/core (Pure TypeScript, zero RN/DOM deps)"]
        M["Models
Tracker, JournalEntry, Achievement
+ FocusSession, SingleTask, UrgePause, SensoryProfile"]
        L["Domain Logic
Streak math, Achievement evaluator
Focus state machine, Urge-pause timer"]
        S["Store Factories
Zustand creators parameterized by StateStorage"]
        IO["Local Backup
Versioned JSON export / import schema"]
    end

    subgraph Mobile["apps/mobile (Existing Expo SDK 55 App)"]
        RNUI["Expo Router + NativeWind UI
Home / Learn / Journal / Progress / Help"]
        AS["AsyncStorage Adapter"]
        RNUI --> AS
    end

    subgraph Quest["apps/quest (Thin Vite + React 19 Client for Meta Quest Browser)"]
        PWA["Mode A: 2D Low-Stim Focus PWA
Pinned beside app.t3.codes / GitHub in Horizon OS"]
        XR["Mode B: Immersive WebXR Calm Space
R3F + @react-three/xr (VR room / AR passthrough dimmer)"]
        IDB["localStorage / IndexedDB Adapter"]
        PWA --> IDB
        XR --> IDB
    end

    AS --> S
    IDB --> S
    S --> L
    L --> M
    IO -. "Optional manual JSON transfer
(MVP, zero backend)" .-> AS
    IO -. "Optional manual JSON transfer
(MVP, zero backend)" .-> IDB
```

### Key Architectural Decisions

1. **Zero premature backend:** Both `apps/mobile` and `apps/quest` remain strictly local-first. Cross-device transfer in MVP is an explicit, user-triggered **JSON export/import** (preserving PureMind's core privacy promise). Optional end-to-end encrypted sync is deferred to Milestone 3.
2. **Storage-agnostic Zustand stores in `packages/core`:** Refactor the existing `useTrackerStore`, `useJournalStore`, `useAchievementStore`, and `useSettingsStore` into factory functions accepting a Zustand `StateStorage` adapter (`AsyncStorage` on Expo; `localStorage` / IndexedDB wrapper on Quest). Existing AsyncStorage keys (`puremind:trackers`, `puremind:journal`, `puremind:achievements`, `puremind:settings`) remain unchanged to guarantee zero data loss for existing mobile users.
3. **New domain entities in `packages/core` (minimal additions):**
   - `SensoryProfile`: `theme` (`'obsidian' | 'warm-slate' | 'paper-muted'`), `dimmerLevel` (`0..0.85`), `reducedMotion: boolean` (default `true`), `soundscape` (`'none' | 'brown-noise' | 'soft-rain'`), `audioVolume` (`0..0.5`, always opt-in, starts muted).
   - `SingleTask`: `id`, `title`, `microStep?` (smallest 2-minute starting action for ADHD inertia), `status` (`'active' | 'parked' | 'done'`), `createdAt`, `completedAt?`. Strictly **one** `active` task at a time; at most 3 `parked` items to prevent backlog overwhelm.
   - `FocusSession`: `id`, `taskId?`, `durationSec` (presets: `120` 2-min starter, `900` 15-min, `1500` 25-min, `2700` 45-min), `startedAt`, `endedAt?`, `outcome` (`'completed' | 'paused-early' | 'abandoned'`).
   - `UrgePauseRecord`: `id`, `startedAt`, `durationSec` (default `180` — 3-minute wave), `cravingBefore: 0..10`, `cravingAfter?: 0..10`, `linkedJournalEntryId?`.

---

## 5. MVP Scope (Buildable in 1–2 Weekends)

### In-Scope (5 Focused Capabilities)

1. **Sensory Profile & Dimmer Control:** Instant switching between low-contrast dark/warm themes, reduced motion on by default, opt-in muted-by-default ambient sound (Web Audio API brown noise — no external CDN audio required), and dimmer slider.
2. **Single-Task Anchor + Gentle Focus Timer (2D PWA):** Set one active task + optional 2-minute micro-step, pick a preset timer (`2m` / `15m` / `25m` / `45m`), view calm non-flashing progress, and end with a gentle transition cue (visual glow + optional soft chime). Designed to sit cleanly as a narrow side-panel window next to `app.t3.codes` in Meta Quest Browser.
3. **Urge / Craving Pause Protocol:** One-tap panic-free "Pause Urge" button accessible from both 2D PWA and WebXR. Runs a 3-minute paced visual breathing ring (4s inhale / 6s exhale), optional before/after craving rating (`0–10`), and saves directly into PureMind's `JournalEntry` / `UrgePauseRecord` local store.
4. **Immersive WebXR Calm Space (Thin v1):** One button to enter `immersive-vr` (minimalist matte environment with soft horizon + floating focus timer / breathing sphere) or `immersive-ar` (passthrough with adjustable dark calming vignette). Interactable with Quest hand pinch or controller pointer.
5. **Sobriety Snapshot & Local JSON Export/Import:** Read-only calm display of primary clean-day counter (no streak-shaming) + manual JSON export/import compatible with `packages/core` schema.

### Explicitly Out-of-Scope for MVP

- User accounts, authentication, cloud backend, or real-time cross-device sync.
- Native Unity / C# / OpenXR Android APK builds or Meta Horizon Store submission.
- Embedding external dev tools (`app.t3.codes`, GitHub, Linear) inside a WebGL/WebXR canvas.
- AI therapist / chatbot coaching, push-notification nagging, social feeds, or gamified streak-loss penalties.
- Multi-user shared rooms or complex 3D spatial environments / heavy GLB assets.

---

## 6. Acceptance Criteria (EARS Format)

- **AC-1 (Single-Task Focus):** While a task is marked `active`, the system shall display only that task and its optional 2-minute micro-step on the primary Focus view, keeping `parked` tasks collapsed behind an explicit toggle.
- **AC-2 (Sensory Predictability):** When the Quest Focus app loads for the first time, the system shall initialize with audio muted, `reducedMotion` enabled, and a low-contrast dark palette so no unexpected sound or rapid animation occurs.
- **AC-3 (Gentle Session Transition):** When a FocusSession timer reaches `00:00`, the system shall transition smoothly to a rest prompt using a slow visual pulse (and optional soft tone only if audio was explicitly enabled) without modal alarms or sudden flashes.
- **AC-4 (Urge Pause Protocol):** When the user activates "Pause Urge" from either the 2D PWA or WebXR mode, the system shall start a 3-minute paced breathing visual within 200 ms and offer an optional post-pause check-in that persists locally as a `JournalEntry`.
- **AC-5 (Non-Punitive Recovery State):** If a FocusSession is stopped early or a sobriety tracker is reset, the system shall record the event neutrally without losing previously earned **Achievements** (preserving `GLOSSARY.md` semantics) and without guilt-inducing messaging.
- **AC-6 (WebXR Graceful Fallback):** When opened in a browser without WebXR support (e.g., desktop Chrome or macOS Safari), the system shall hide or disable immersive VR/AR entry controls cleanly while keeping the 2D Focus PWA fully functional.
- **AC-7 (Quest Hand/Controller Ergonomics):** While in an `immersive-vr` or `immersive-ar` session on Meta Quest Browser, the system shall allow starting/pausing the timer and triggering "Pause Urge" via controller trigger or index-thumb pinch, without overriding Horizon OS's reserved left-palm exit gesture.
- **AC-8 (Zero Regression on Expo Mobile):** When `packages/core` is extracted from `LUNARITYai/PureMind`, all existing Jest suites in `apps/mobile` shall pass unchanged and existing AsyncStorage keys (`puremind:*`) shall hydrate without migration errors.

---

## 7. Phased Delivery Plan

| Milestone                                        | Scope                                                                                                                                                                                                                           | Deliverable & Verification                                                                                                          | Effort    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| **M0 — 2D Low-Stim Focus PWA**                   | Standalone `apps/quest` (Vite + React 19 + Tailwind + Zustand `localStorage`) with Sensory Profile, Single-Task Anchor, Gentle Timer, and 3-min Urge Pause.                                                                     | Deployed over HTTPS (e.g. Cloudflare Pages / local HTTPS dev tunnel) and tested in Meta Quest Browser pinned beside `app.t3.codes`. | 1 weekend |
| **M1 — Workspace & `packages/core` Extraction**  | Convert `LUNARITYai/PureMind` to npm/pnpm workspaces (`apps/mobile`, `apps/quest`, `packages/core`); move `src/models/*`, `src/lib/uuid.ts`, and storage-agnostic store factories into `packages/core`; add JSON export/import. | Existing `apps/mobile` CI (`typecheck`, `lint`, `format:check`, `test`) green; `apps/quest` imports shared types/stores directly.   | 1–2 days  |
| **M2 — Immersive WebXR Calm Space**              | Add Three.js + `@react-three/fiber` + `@react-three/xr` scene inside `apps/quest`: minimal VR calm room, AR passthrough dimmer, floating focus timer & breathing orb, hand/controller ray interaction, foveation enabled.       | Verified on physical Meta Quest via `chrome://inspect` at steady 72 fps in both `immersive-vr` and `immersive-ar`.                  | 1 weekend |
| **M3 — Optional Encrypted Sync & PWA Packaging** | Only after M0–M2 prove daily value: evaluate client-side E2EE sync (e.g. passphrase-derived key + lightweight blob store) and optional Meta WebXR PWA manifest packaging.                                                       | Deferred until real-world usage confirms need.                                                                                      | Future    |

---

## 8. UX & Neurodivergent Safety Guardrails

- **No streak-shaming or red-alert UI:** Replace harsh red countdowns and "You broke your streak!" copy with calm neutral language ("Paused — ready when you are", "New chapter started").
- **Zero-friction start for ADHD:** Include a 2-minute "Just Start" timer preset alongside 15/25/45-minute blocks to overcome task-initiation paralysis.
- **Sensory opt-in, never opt-out:** Audio, ambient motion, and bright themes must always be explicitly enabled by the user.
- **Local-only privacy by default:** Keep `LUNARITYai/PureMind`'s strict zero-telemetry, zero-network-request guarantee intact across both mobile and Quest surfaces.

---

## 9. Key Technical Risks & Mitigations

| Risk                                             | Impact                                                        | Mitigation                                                                                                                                                        |
| ------------------------------------------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Expo Metro + Monorepo hoisting issues**        | React Native / NativeWind breakage when moving to workspaces  | Execute **M0** as a standalone app first; isolate workspace refactoring in **M1** as a dedicated PR with full `jest-expo` + `expo start` verification.            |
| **WebXR HTTPS requirement during local dev**     | `navigator.xr` unavailable over plain HTTP on LAN             | Use HTTPS dev proxy (e.g., Vite TLS plugin or Cloudflare Tunnel / Tailscale HTTPS) when testing on Quest.                                                         |
| **Quest 3/3S `immersive-ar` passthrough quirks** | Opaque canvas background hides passthrough; performance drops | Enforce transparent WebGL clear color (`alpha: true`, clear alpha `0`) in AR mode, enable `renderer.xr.setFoveation(1)`, and avoid heavy post-processing shaders. |
| **Scope creep into "VR OS / IDE"**               | Delays MVP indefinitely                                       | Enforce the Horizon OS multi-window split: 2D PWA sits beside `app.t3.codes`; WebXR is strictly for calm focus & urge-pause rituals.                              |

---

## 10. References

- `LUNARITYai/PureMind` repository: https://github.com/LUNARITYai/PureMind
- Meta Horizon OS — Getting Started with WebXR PWAs: https://developers.meta.com/vr/documentation/web/pwa-webxr-gs/
- WebXR on Meta Quest Browser Developer Guide (Three.js / R3F): https://threejsresources.com/webxr/meta-quest
- `@react-three/xr` v6 overview (Poimandres): https://pmnd.rs/blog/reintroducing-react-three-xr
