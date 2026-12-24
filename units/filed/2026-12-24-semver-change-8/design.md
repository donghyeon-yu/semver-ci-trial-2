# Design

- `SemVer.inc` checks the base with the identifier, before it changes a number. A release type that does not start with `pre` takes no base, so it does not check it.
- `pre` takes the higher one of the number raised by one and the base, so that a pipeline that always gives the same base keeps going up after it reached the base.
- `nextInChannel` asks `channel` which channel a version is in, so that it groups versions as the other functions on channels do.
- It counts with `BigInt`, because a prerelease keeps a number from `MAX_SAFE_INTEGER` on as a text, and a sum of numbers would lose its last digits.
