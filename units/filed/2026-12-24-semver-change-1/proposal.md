# Proposal

## Why

Firmware is often built again from the same version with a new toolchain, as `1.4.0+7` and then `1.4.0+8`. Semantic Versioning leaves build metadata out of precedence, which is right as the default, but an update server has to tell those two apart. `compare` calls them equal, `maxSatisfying` returns whichever stands first, a range `>=1.4.0+7` admits `1.4.0+6`, and `valid` and `inc` drop the build.

## What Changes

- An option `includeBuild`, beside `includePrerelease`, with which build metadata counts in each version, comparator and range that is read with it.
- `SemVer` and `Range` have the flag `includeBuild`, and one that was read with another flag is read again.
- An increment, and a truncation to `major`, `minor` or `patch`, gives a version without build metadata.
- Without the option nothing changes.
