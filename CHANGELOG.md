# Changelog

All notable changes to the **commnode.github.io** website and documentation hub are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Custom `404.html` error page for GitHub Pages navigation recovery.
- Ongoing review of `sitemap.xml` and `robots.txt` as new documentation routes are added.

## [1.0.0] — 2026-12-27

### Added
- **Documentation (`README.md`):** Rewritten project overview, feature highlights, repository layout, local development instructions, and GitHub Pages deployment checklist.
- **Contributor Guidelines (`CONTRIBUTING.md`):** Added workflow for reporting issues, local preview, pull request standards, and cross-repository links.
- **Version Control Hygiene (`.gitignore`):** Added ignore rules tailored for Node.js (`node_modules/`), WebStorm (`.idea/`), build artifacts, local environment files, and OS metadata.
- **Release Tracking (`CHANGELOG.md`):** Established structured changelog following Keep a Changelog conventions.

### Changed
- **Release Alignment:** Synchronized website documentation and repository metadata with **CommNode v1.0.0** (CustomTkinter desktop interface, Argon2id role-based authentication, X25519/Ed25519 handshake, AES-256-GCM encrypted JSON protocol over TCP/UDP, and cross-platform data directory handling).