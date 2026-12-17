# Changelog

All notable changes to Pitaya Smoothie for Zed are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project uses [Semantic Versioning](https://semver.org/):

- **Major**: a theme is renamed or removed, so people who picked it lose it.
- **Minor**: a new theme or variant is added.
- **Patch**: colours are fixed or tuned.

Bump `version` in `extension.toml` with each release, since the Zed registry
publishes the version it finds there. Each release notes the Pitaya Smoothie
palette version it was built from.

## [Unreleased]

## [0.1.0] - Unreleased

First release, built from the Pitaya Smoothie 3.0.0 palette.

### Added

- Five themes: Pitaya smoothie (dark), Pitaya sorbet (soft dark),
  Pitaya milkshake (light), Pitaya neon (high contrast) and
  Pitaya neon spring (high contrast with green accents).
- A version of each theme without italics.
- A build script that generates the themes from the main repository's palette
  and checks their contrast, and a CI job that runs it.
- The extension id `pitaya-smoothie-theme`, as the Zed registry requires.

[Unreleased]: https://github.com/trallard/pitaya-smoothie-zed/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/trallard/pitaya-smoothie-zed/releases/tag/v0.1.0
