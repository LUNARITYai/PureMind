# Git Workflow

Trunk-based, squash-only. Rationale: [ADR-0001](../adr/0001-trunk-based-squash-only.md).

## Vocabulary

- **Trunk**: `main`, the only long-lived branch. Always shippable.
- **Short-lived branch**: cut from the latest `main`, merged within 1-2 days. If it will take longer, split it.
- **Dark merge**: merging unfinished user-facing work behind a flag or an unlinked route so it can land on `main` early.
- **Fix forward**: repair a bad change with a new short PR, or undo it with a revert PR. No release or hotfix branches.

## Branches

- Name: `<type>/<short-kebab-description>`, where type is `feat`, `fix`, `chore`, `docs`, `refactor` or `test`. Use `feat/`, never `feature/`. No ticket numbers.
- Stay current by rebasing onto `main`, not merging `main` in. `git push --force-with-lease` is allowed on your own feature branch only.
- Exception: `pr-assets` is an orphan branch that stores PR screenshots. It never merges and is exempt from the short-lived rule. Do not delete it; old PRs link to its images.

## Pull requests

- Every change reaches `main` through a PR. No direct pushes.
- Squash-merge only. The PR title is the commit message, so it must be a conventional commit (`feat: ...`, `fix: ...`). CI enforces this. Commits inside the branch are free-form.
- Required CI check `ci` runs typecheck, lint, format:check and test.
- Branches are deleted automatically on merge.
- The pre-commit hook stays fast (lint-staged only). CI is the full gate. Never bypass hooks with `--no-verify`.

## Releases

Releases are `vX.Y.Z` tags on `main`, starting with Phase 7. Store builds come from tags.

## Rules for agents

- Never commit or push unless asked.
- Never commit to `main`. Branch, push, open a PR.
- Never use `--no-verify`.
- Never force-push, except `--force-with-lease` on a feature branch you created.
- Merge a PR only when all of these hold:
  - it carries the `reviewed-by-human` label;
  - the `ci` check is green;
  - the label was added by the repo owner (check `gh api repos/LUNARITYai/PureMind/issues/<n>/events`);
  - no commits landed after the label was added, otherwise the review is stale and the human must re-apply it.

  Merge with `gh pr merge <n> --squash`.
