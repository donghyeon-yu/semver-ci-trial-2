# Design

- `src/internal/re.ts` adds the two tokens at the end, so that the numbers of the others stay. They match a whole comparator: the operator, the three numbers and the identifiers before the `*`.
- `src/classes/range.ts` rewrites such a comparator first in `parseComparator`, before carets, tildes, x-ranges and stars. A caret or a tilde keeps its operator with the lowest version, so the rewritings after it give its upper bound.
- The first version past `beta.*` is `beta-`: `-` is the lowest character of an identifier, so no identifier sorts between `beta` and `beta-`, and `beta2` and `betamax` stay out.
- An identifier of digits is raised as a `BigInt`, because it may be larger than the largest safe integer.
- The hyphen range needs no change: its expression does not match a version with a `*` in its prerelease.
