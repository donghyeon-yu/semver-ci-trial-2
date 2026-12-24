# Design

- `channel` takes the identifiers of the parsed prerelease before the first one made of digits only. It tests the text of an identifier and not its type, because `SemVer` keeps a number that is not a safe integer as a text.
- `channelRange` writes the lower bound and the x-range of the prerelease in one set, and the release in a second one, so that the text is read by `Range` like any other range and no reader of its own is needed.
- `newestInChannel` hands that text to `maxSatisfying` with the options.
- The range of a channel rests on `Range` reading an x in the place of the last identifiers of a prerelease, as in `2.0.0-beta.*` and `2.0.0-*`.
