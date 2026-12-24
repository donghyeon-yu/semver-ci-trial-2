# Design

- `SemVer.format()` writes the build into `version` under the flag. `valid`, `clean`, the `value` of a comparator and the text of a range are made from `version`, so they keep the build without a change of their own.
- `SemVer.compare` ends with `compareBuild` under the flag. It does not take the short way of two equal `version` texts there, because a `SemVer` that was read without the flag has a build that its `version` does not show.
- `Range` keeps the build in its text under the flag, and the key of its cache has a bit for the flag. The pattern of a partial version allows a build only after three parts, so the build of a version with a missing part, such as `1.4+7`, is removed before the part is read. So is the build after a prerelease wildcard, such as `2.0.0-beta.*+7`, which stands for many versions.
- `outside` and `minVersion` compared versions without the options, which would lose the build. They pass them now.
- `minVersion` adds the identifier `0` to the build for a comparator `>`: no version stands between a build and that build with `0` added.
- `coerce` stays as it is: it takes a build from a text with `includePrerelease` only.
