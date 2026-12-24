# Proposal

## Why

Customers get updates from the channel of the version that they installed: whoever has `2.0.0-beta.3` gets the later betas of 2.0.0 and then the release 2.0.0, but no `rc` and no `alpha`. Cutting the channel out of a prerelease with a regular expression breaks on `beta.3.hotfix` and on a timestamp.

## What Changes

- `channel` reads the name of the channel of a version.
- `channelRange` writes, as a text that can be kept, the range that whoever has a version installed follows.
- `newestInChannel` finds in a list the newest version that they should get.
