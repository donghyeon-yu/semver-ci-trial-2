# Proposal

## Why

A release tool that adds release types of its own needs the arithmetic of an increment. All of it is inside the method `inc` of `SemVer`, which calls itself and writes the text of the version again at each step, so nothing else can call it.

## What Changes

- `incrementRelease` of `semver/internal/increment-release` raises the numbers of a version for `major`, `minor`, `patch` and `release`.
- `incrementPrerelease` of `semver/internal/increment-prerelease` raises the prerelease of a version.
- `inc` calls the two and does not call itself. What a caller of `inc` sees stays as it is, the errors included.
