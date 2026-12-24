import type { Identifier, IdentifierBase, SemVer } from "semver/classes/semver";
import { compareIdentifiers, foldCase } from "semver/internal/identifiers";

const isPrereleaseIdentifier = (prerelease: Identifier[], identifier: string, ignoreCase: boolean) => {
  const identifiers = identifier.split(".");
  if (identifiers.length > prerelease.length) {
    return false;
  }

  for (let i = 0; i < identifiers.length; i++) {
    if (compareIdentifiers(foldCase(prerelease[i], ignoreCase), foldCase(identifiers[i], ignoreCase)) !== 0) {
      return false;
    }
  }

  return true;
};

export const incrementPrerelease = (version: SemVer, identifier?: string, identifierBase?: IdentifierBase) => {
  const base = Number(identifierBase ?? 0);

  if (version.prerelease.length === 0) {
    version.prerelease = [base];
  } else {
    let i = version.prerelease.length;
    while (--i >= 0) {
      const item = version.prerelease[i];
      if (typeof item === "number") {
        version.prerelease[i] = Math.max(item + 1, base);
        i = -2;
      }
    }
    if (i === -1) {
      if (
        foldCase(identifier, version.ignoreCase) === foldCase(version.prerelease.join("."), version.ignoreCase) &&
        identifierBase === false
      ) {
        throw new Error("invalid increment argument: identifier already exists");
      }
      version.prerelease.push(base);
    }
  }
  if (identifier) {
    const startsWithIdentifier = isPrereleaseIdentifier(version.prerelease, identifier, version.ignoreCase);
    const count = identifier.split(".").length;
    if (!startsWithIdentifier || Number.isNaN(Number(version.prerelease[count]))) {
      const kept =
        startsWithIdentifier && version.ignoreCase ? version.prerelease.slice(0, count).join(".") : identifier;
      version.prerelease = identifierBase === false ? [kept] : [kept, base];
    }
  }
};
