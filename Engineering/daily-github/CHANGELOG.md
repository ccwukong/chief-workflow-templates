# Changelog

Changes to the `daily-github` template. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] — 2026-12-03

### Changed

- The act step is a `for-each` step (it was written `map`, which Chief still reads).
- It learns from earlier runs: `learn: true` gives every agent step what the takeaways of the last three
  completed runs say to carry forward, and the plan step is given the items the last completed run
  found, so it carries them without duplicates.
- Needs Chief 0.6.0 or later, which has `learn` and `{{last-run…}}`.

## [1.0.2] — 2026-12-02

### Added

- A **Verified** section in the README: when the template last ran for real, against what, and what it cost.

## [1.0.1] — 2026-11-29

### Changed

- How to import: type the template's folder on Chief's **From templates** tab (Chief 0.4.6 and later);
  the link is kept for Chief 0.4.5.

## [1.0.0] — 2026-11-29

### Added

- From Chief's `examples/daily-github.yaml`, without the `compensate` block (Chief no longer has it), and with a declared `lookback-hours` input field.
