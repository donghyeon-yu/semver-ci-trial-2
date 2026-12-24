# Proposal

## Why

Prereleases are published in channels, and a machine that follows one channel needs a range for every build of it. `2.0.0-beta.*` throws, and `>=2.0.0-beta.0 <2.0.0-rc.0` admits other channels that sort between the two, such as `2.0.0-nightly.5`.

## What Changes

- A comparator of a range whose prerelease ends with `*`, such as `2.0.0-beta.*` and `2.0.0-*`, stands for every prerelease with that beginning, alone and after `<`, `>`, `<=`, `>=`, `=`, `~`, `~>` and `^`.
- `semver/internal/re` names two more regular expressions, `PRERELEASEWILDCARD` and `PRERELEASEWILDCARDLOOSE`.
