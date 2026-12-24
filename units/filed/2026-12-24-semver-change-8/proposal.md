# Proposal

## Why

Pipelines that publish betas of the same version take the next number from `inc`, which knows only the version that it is given, so two of them can take the same number. A base of `inc` other than `0` and `1` was read as `1`, and a base that is no number was read as `0` without a word.

## What Changes

- `nextInChannel` names the next free version of a channel for a list of published versions.
- The base of `inc` is any whole number. A prerelease with a lower number goes up to the base.
- `inc` of `SemVer` throws for a base that is not a whole number, and the function `inc` returns `null`.
