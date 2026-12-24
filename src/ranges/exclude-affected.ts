import { Range } from "semver/classes/range";
import { SemVer } from "semver/classes/semver";
import { compare } from "semver/functions/compare";
import { parse } from "semver/functions/parse";
import { satisfies } from "semver/functions/satisfies";
import type { OptionsOrLoose } from "semver/internal/parse-options";

const affectedVersions = (versions: (SemVer | string)[], affected: Range, options?: OptionsOrLoose) => {
  const parsed = versions
    .map((version) => parse(version, options))
    .filter((version) => version !== null)
    .map((version) => new SemVer(version, options))
    .filter((version) => affected.test(version))
    .sort((a, b) => compare(a, b, options))
    .map(({ version }) => version);
  return [...new Set(parsed)];
};

const withExclusions = (part: string, versions: string[]) => {
  if (versions.length === 0) {
    return part;
  }
  const exclusions = versions.map((version) => `!=${version}`).join(" ");
  if (part === "") {
    return exclusions;
  }
  const kept = part.trimEnd();
  return `${kept} ${exclusions}${part.slice(kept.length)}`;
};

export const excludeAffected = (
  versions: (SemVer | string)[],
  range: Range | string,
  affected: Range | string,
  options?: OptionsOrLoose
) => {
  const { raw } = new Range(range, options);
  const excluded = affectedVersions(versions, new Range(affected, options), options);
  return raw
    .split("||")
    .map((part) =>
      withExclusions(
        part,
        excluded.filter((version) => satisfies(version, part, options))
      )
    )
    .join("||");
};
