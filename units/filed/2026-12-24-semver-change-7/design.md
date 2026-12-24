# Design

- `COMMA` is the last token of `semver/internal/re`. Its expression captures the character before the comma and only looks at the character after it, so that one character can stand between two commas. A comma at an end of a part, or beside another comma, does not match and stays, and the comparator that holds it is refused as before.
- `parsePart` of `Range` replaces the commas first, before the build metadata, the exclusions and the hyphen range are read, so that each of these reads a part as if it had been written with spaces. `raw` is set before that and keeps the commas.
- `excludeAffected` works on the parts of `raw`, split at `||`, and not on the sets, because a set does not hold the text of its author. Each part is tested alone with `satisfies`, so a part that is left out in loose mode admits nothing. The exclusions are written at the end of the part, before its whitespace.
- The exclusions `!=` themselves are read by `Range`. This unit writes them and does not add how they are read.
- Each version that `parse` reads is read again with the options, so that a `SemVer` that was made without `includeBuild` is written with its build metadata when the options have it.
