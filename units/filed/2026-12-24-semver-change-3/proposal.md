# Proposal

## Why

A range that leaves one broken release out has to be written today as two sets, such as `>=1.0.0 <1.2.3 || >1.2.3 <2.0.0`. It is easy to get wrong, and more so with several versions or a whole minor line left out. A form that offers the operators of a range also has to keep their list by hand.

## What Changes

- A part of a range takes `!=` with a version or a partial version, any number of times, and leaves those versions out.
- The functions on ranges follow it, because the part is read into the sets of comparators that they already read.
- The package exports `RANGE_OPERATORS`, the operators that a version in a range may have.
- `semver/internal/re` names the expressions `EXCLUSION` and `EXCLUSIONLOOSE`.
