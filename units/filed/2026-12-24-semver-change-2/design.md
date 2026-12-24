# Design

- `foldCase` of `semver/internal/identifiers` gives an identifier in small letters when the flag is set. `SemVer` folds at the comparison and keeps its parts as they were written, so that no text changes. `compareIdentifiers`, which takes no options, stays as it is.
- `SemVer` and `Range` hold the flag `ignoreCase` beside `loose` and `includePrerelease`, and one that has another flag is read again. The cache of the sets of a range has the flag in its key, because the comparators in a set hold the options that they were read with.
- `minVersion` and `outside` hand their options to each comparison. They compared some versions without the options, which made no difference while no option changed the order.
- `Comparator.intersects` and `subset` compare the texts of two versions to see whether they are the same, and fold both texts first.
- When `inc` restarts the number after an identifier that is there in another case, it writes the identifier as the prerelease has it.
