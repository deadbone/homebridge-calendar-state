# Changelog

## 0.1.9 (beta)

- Update ESLint to 10.17.0, typescript-eslint to 8.76.0, @types/node to 24.19.5 and rimraf to 6.1.5. Update Prettier to 3.10.3.

## 0.1.8

- Change the license for this and future releases from MIT to Apache-2.0.
- Update development dependencies, including Homebridge 2.5.1, TypeScript 6, and ESLint 10.

## 0.1.7

- Validate the plugin on Node.js 26 with Homebridge 2.5.0.

## 0.1.6

- Test scheduling at local midnight on regular days and across daylight saving time changes.

## 0.1.5

- Document how to update the plugin from Homebridge UI in the English and French installation guides.

## 0.1.4

- Make manual npm Trusted Publishing create the matching git tag and GitHub Release.
- Use astronomical season boundaries so early September remains summer in the northern hemisphere.

## 0.1.3

- Add npm package archive verification before publication.
- Verify required package files and block forbidden local/specification files from npm archives.

- Fix the Homebridge UI config schema to use JSON Schema object-level `required` arrays instead of field-level booleans.
- Catch and log runtime accessory refresh/evaluation errors so Homebridge does not receive unhandled plugin exceptions.

## 0.1.0

- First stable release line.
- Promote the package version from alpha to the stable release line.
- Includes the previous Homebridge UI date override fix and all previous calendar state features.
- Add GitHub Actions Trusted Publishing for internal PR beta packages and stable releases without npm tokens.
- Publish PR beta builds with unique `beta.pr.<PR>.<RUN>.<ATTEMPT>` versions under the npm `beta` tag.
- Release stable patch versions automatically after merged PRs to `main`, including the npm `latest` publish, git tag, and GitHub Release.
- Allow manually publishing the current stable package through GitHub Actions Trusted Publishing.
- Document the npm trusted publisher settings and beta/stable release flow for this repository.

## 0.1.0-alpha.7

- Treat Homebridge UI date override add forms with empty dates and unchecked boolean fields as empty rows so they do not affect saved configuration.

## 0.1.0-alpha.6

- Fixes Homebridge UI array forms so empty `dateOverrides` and `specialDates` add rows do not block configuration saves.
- Keeps runtime validation for partially filled date override and special date entries.

## 0.1.0-alpha.5

- Adds a persisted `Vacation Mode` HomeKit switch that marks the day off and disables working, office, and work-from-home states while active.
- Adds read-only meteorological season sensors: `Is Spring`, `Is Summer`, `Is Autumn`, and `Is Winter`.
- Adds Homebridge UI schema options for Vacation Mode and season hemisphere.
- Documents future ideas for holiday ranges and tomorrow-oriented sensors without implementing them yet.

## 0.1.0-alpha.4

- Expose calendar states only as read-only occupancy sensors.
- Remove the Homebridge UI `exposeAs` switch option.
- Remove stale switch services from cached accessories during migration.

## 0.1.0-alpha.3

- Rename the Homebridge UI package display name to `Homebridge Calendar State`.
- Update the default platform display name for new configurations.

## 0.1.0-alpha.2

- Ignore empty Homebridge UI rows in `dateOverrides` while still rejecting partially filled override entries without a valid `YYYY-MM-DD` date.
- Fix npm metadata links to point to the published GitHub repository.

## 0.1.0-alpha.0

- Initial alpha dynamic platform plugin.
- Adds configurable calendar state sensors or read-only switches.
- Adds timezone-aware evaluation, date overrides, special dates, Homebridge UI schema, tests, assets, and wiki drafts.
