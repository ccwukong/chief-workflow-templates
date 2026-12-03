# Changelog

Changes to the `peter-lynch-stock-analysis` template. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] — 2026-12-03

### Changed

- The facts step no longer lists `tools: [WebSearch, WebFetch]`: Chief ignores a step's tool list since
  0.5.2, and the step uses the web tools Claude Code allows. Brave Search can be added as its MCP server.
- How to import: Chief lists the templates to pick from on the **From templates** tab.

## [1.1.0] — 2026-12-02

### Added

- A budget: Chief warns at $5 and asks before going past $15. A real run cost $8.02, most of it the facts step reading web pages.
- A **Verified** section in the README: when the template last ran for real, against what, and what it cost.

## [1.0.0] — 2026-11-29

### Added

- First version: gather the figures for one ticker, walk Peter Lynch's decision tree to one of his six
  categories, confirm it at a gate, then run the category's checklist and the two-minute drill.
