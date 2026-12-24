# Design

- Both functions change the `SemVer` that they are given and return nothing. They leave `version`, `raw` and `build` as they are, so `inc` writes the text of the version once, at its end.
- `inc` keeps the check of the identifier, because the check depends on the mode in which the version was read and comes before any change.
- `inc` keeps the release types that start with `pre`, each as a call of `incrementRelease` where the numbers go up and a call of `incrementPrerelease`. It hands every other release type to `incrementRelease`, which throws for one that it does not know.
- `premajor`, `preminor` and `prepatch` empty the prerelease before `incrementRelease`, so that the number always goes up.
- An array of the prerelease that `inc` emptied in place before is still emptied in place, because a caller may hold it.
- The two files import `SemVer` as a type only, so no import at run time goes in a circle.
