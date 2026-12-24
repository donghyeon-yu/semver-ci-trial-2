# Proposal

## Why

NuGet compares the labels of a prerelease without regard to case, so `1.0.0-RC.1` and `1.0.0-rc.1` are one version there. `semver` takes them for two and puts capital letters first, so a mirror of NuGet packages downloads a package twice, `satisfies` turns down versions that NuGet accepts, and `inc` starts again at `rc.0` when the label was written `RC`.

## What Changes

- An option `ignoreCase` lets the identifiers of prereleases and of build metadata compare without their case, in versions, comparators, ranges and the functions on them. The texts keep the case in which they were written.
- `compareIgnoreCase(a, b)` is added, to hand to `sort`.
