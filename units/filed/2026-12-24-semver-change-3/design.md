# Design

- `Range` reads each part with `parsePart`. It takes each exclusion out of the part with `re[t.EXCLUSION]`, or `re[t.EXCLUSIONLOOSE]` in loose mode, and reads the rest with `parseRange` as before. A part without an exclusion goes to `parseRange` alone, so its sets and their cache stay as they are.
- For each exclusion, `<` and `>` with its version are read with `parseRange`, so that partial versions, loose versions and `includePrerelease` have the bounds that these operators already give them. Each set is split into the one below and the one above.
- `narrowSet` keeps of a set its version without an operator, or its tightest lower and upper bound, and gives `null` for a set that no version meets. Sets that admit nothing are dropped at each exclusion, so the sets grow by at most one for each and not twofold.
- `Comparator` does not read `!=`: a comparator is one bound or one version, and `subset`, `outside` and `minVersion` rest on that. An operator `!=` in `Comparator` would need a case in each of them.
- The two expressions stand last in `re`, so that the numbers of the others stay.
