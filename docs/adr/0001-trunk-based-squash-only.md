# Trunk-based development with squash-only merges

`main` is the only long-lived branch and is always shippable. Every change lands through a short-lived branch and a PR that is squash-merged, so `main` has one conventional-commit per PR. We dropped `develop` (PR #4) because a solo project gains nothing from a staging branch, and its merge-commit ladder made history hard to read and revert.

## Considered Options

- **Git Flow (`develop` + release branches):** rejected. It adds integration overhead with no second team to buffer against.
- **Merge commits:** rejected. Branch-internal WIP commits would pollute `main`; a squash gives one revertable unit per PR.

## Consequences

- Unfinished user-facing work merges dark (flag or unlinked route) instead of living on a long branch.
- Releases are `vX.Y.Z` tags on `main`; a bad release is fixed forward or reverted by PR.
- Only the PR title needs to be a conventional commit, because it becomes the commit message.
