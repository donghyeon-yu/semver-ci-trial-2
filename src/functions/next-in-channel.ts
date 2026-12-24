import type { SemVer } from "semver/classes/semver";
import { channel } from "semver/functions/channel";
import { parse } from "semver/functions/parse";
import { foldCase } from "semver/internal/identifiers";
import { parseOptions } from "semver/internal/parse-options";
import type { OptionsOrLoose } from "semver/internal/parse-options";

const numberAfterChannel = (version: SemVer, channelOfVersion: string) => {
  const identifier = version.prerelease[channelOfVersion.split(".").length];
  return identifier === undefined ? undefined : BigInt(identifier);
};

export const nextInChannel = (
  versions: readonly (SemVer | string)[],
  version: SemVer | string,
  options?: OptionsOrLoose
) => {
  const wanted = parse(version, options);
  const wantedChannel = wanted && channel(wanted, options);
  if (!wanted || !wantedChannel) {
    return null;
  }

  const ignoreCase = !!parseOptions(options).ignoreCase;
  const isInWantedChannel = (published: SemVer) =>
    published.compareMain(wanted) === 0 &&
    foldCase(channel(published, options), ignoreCase) === foldCase(wantedChannel, ignoreCase);

  let next = numberAfterChannel(wanted, wantedChannel) ?? 0n;
  for (const candidate of versions) {
    const published = parse(candidate, options);
    if (!published || !isInWantedChannel(published)) {
      continue;
    }
    const taken = numberAfterChannel(published, wantedChannel);
    if (taken !== undefined && taken >= next) {
      next = taken + 1n;
    }
  }

  return `${wanted.major}.${wanted.minor}.${wanted.patch}-${wantedChannel}.${next}`;
};
