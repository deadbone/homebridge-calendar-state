# Changelog

## 2027-01-01 — Homebridge transport metadata

- Add the `supports-hap` npm keyword so Homebridge can identify the plugin's HomeKit transport. Runtime behavior and configuration are unchanged.

## 2026-12-17 — Package metadata and documentation

- Use the public alias for package authorship and copyright. Refer to the manifest for compatibility and to npm for releases.

## 2026-12-17 — Development tools

- Update ESLint, typescript-eslint, @types/node, rimraf and Prettier.

## 2026-12-04 — License and dependencies

- Change the license for this and future releases from MIT to the Apache License.
- Update development dependencies, including Homebridge, TypeScript and ESLint.

## 2026-11-21 — Node.js compatibility

- Validate the expanded Node.js support range with Homebridge.

## Midnight and daylight saving tests

- Test scheduling at local midnight on regular days and across daylight saving time changes.

## 2026-11-07 — Updates in Homebridge UI

- Document how to update the plugin from Homebridge UI in the English and French installation guides.

## 2026-09-12 — Manual releases

- Make manual npm Trusted Publishing create the matching git tag and GitHub Release.
- Use astronomical season boundaries so early September remains summer in the northern hemisphere.

## 2026-07-24 — Archive verification

- Add npm package archive verification before publication.
- Verify required package files and block forbidden local/specification files from npm archives.

- Fix the Homebridge UI config schema to use JSON Schema object-level `required` arrays instead of field-level booleans.
- Catch and log runtime accessory refresh/evaluation errors so Homebridge does not receive unhandled plugin exceptions.

## 2026-07-19 — First stable release

- First stable release line.
- Promote the package version from alpha to the stable release line.
- Includes the previous Homebridge UI date override fix and all previous calendar state features.
- Add GitHub Actions Trusted Publishing for internal PR beta packages and stable releases without npm tokens.
- Publish PR beta builds with unique `beta.pr.<PR>.<RUN>.<ATTEMPT>` versions under the npm `beta` tag.
- Release stable patch versions automatically after merged PRs to `main`, including the npm `latest` publish, git tag, and GitHub Release.
- Allow manually publishing the current stable package through GitHub Actions Trusted Publishing.
- Document the npm trusted publisher settings and beta/stable release flow for this repository.

## 2026-07-18 — Unchecked date overrides

- Treat Homebridge UI date override add forms with empty dates and unchecked boolean fields as empty rows so they do not affect saved configuration.

## 2026-07-18 — Empty date rows

- Fixes Homebridge UI array forms so empty `dateOverrides` and `specialDates` add rows do not block configuration saves.
- Keeps runtime validation for partially filled date override and special date entries.

## 2026-07-18 — Vacation Mode

- Adds a persisted `Vacation Mode` HomeKit switch that marks the day off and disables working, office, and work-from-home states while active.
- Adds read-only meteorological season sensors: `Is Spring`, `Is Summer`, `Is Autumn`, and `Is Winter`.
- Adds Homebridge UI schema options for Vacation Mode and season hemisphere.
- Documents future ideas for holiday ranges and tomorrow-oriented sensors without implementing them yet.

## 2026-07-17 — Read-only sensors

- Expose calendar states only as read-only occupancy sensors.
- Remove the Homebridge UI `exposeAs` switch option.
- Remove stale switch services from cached accessories during migration.

## 2026-07-17 — Platform display name

- Rename the Homebridge UI package display name to `Homebridge Calendar State`.
- Update the default platform display name for new configurations.

## 2026-07-17 — Override validation

- Ignore empty Homebridge UI rows in `dateOverrides` while still rejecting partially filled override entries without a valid `YYYY-MM-DD` date.
- Fix npm metadata links to point to the published GitHub repository.

## Initial platform

- Initial alpha dynamic platform plugin.
- Adds configurable calendar state sensors or read-only switches.
- Adds timezone-aware evaluation, date overrides, special dates, Homebridge UI schema, tests, assets, and wiki drafts.
