# Proposal

## Why

The advisories of GitHub and the manifests of Cargo join comparators with commas, which a range does not read, so a caller has to replace the commas before each call. An advisory is used to write a policy: the range of a dependency without the published versions that the advisory affects, with the rest of the range as its author wrote it.

## What Changes

- A comma between two comparators of a range is read as a space. `raw` keeps it.
- `excludeAffected(versions, range, affected, options)` returns the text of a range with `!=` and the version for each published version that is affected and that the range admits.
- The regular expression of the comma is named `COMMA`.
