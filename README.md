# CommNode Documentation Website

![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-222222?logo=github)
![Release](https://img.shields.io/badge/CommNode-v1.0.0-8B5CF6)
![License](https://img.shields.io/badge/License-MIT-green)

Official website and technical documentation hub for **CommNode v1.0.0**, a cross-platform Python LAN chat application featuring a CustomTkinter interface, role-based Argon2id authentication, and a strict encrypted JSON protocol over TCP and UDP.

---

## Overview

This repository hosts the static web presence published via **GitHub Pages** for CommNode. It centralizes product overview, architecture highlights, security specifications, and setup documentation for end users and contributors.

### Covered Topics (CommNode v1.0.0)

* **Security & Authentication:** Argon2id password hashing with transparent legacy migration, per-account/IP brute-force lockouts, SQLite audit logging, database-enforced admin limits, and HMAC-SHA256 session tokens bound to the handshake transcript.
* **Encrypted Transport Protocol:** Framed JSON envelopes over TCP with ephemeral X25519 key exchange, Ed25519 server identity signatures, SHA-256 fingerprint verification (pinning / TOFU), directional AES-256-GCM encryption, and JSON UDP LAN discovery.

---

## Repository Structure

```text
commnode.github.io/
├── index.html          # Main landing page
├── pages/              # Secondary documentation and feature pages
├── script/             # Client-side JavaScript modules
├── style/              # Stylesheets and theme definitions
├── Logo.png            # Official brand mark
├── package.json        # Node tooling and script definitions
├── package-lock.json   # Locked dependency tree
├── robots.txt          # Search engine crawling directives
├── sitemap.xml         # XML sitemap for indexing
├── LICENSE             # Repository license
└── README.md           # Project overview and maintenance guide
```

---

## Local Development

### Prerequisites

* Node.js and npm (if using scripts defined in `package.json`)
* A modern web browser for local preview

### Setup & Preview

```bash
git clone https://github.com/ciprianos-oss/commnode.github.io.git
cd commnode.github.io
npm install
npm start
```

If `package.json` uses a different script name (e.g., `dev` or `build`), run the corresponding `npm run <script>` command.

---

## Deployment

Pushes to the default branch (`main`) are deployed automatically to GitHub Pages. Before publishing changes:

1. Verify internal links, asset paths (`Logo.png`, `style/`, `script/`), and documentation references to `v1.0.0`.
2. Ensure `sitemap.xml` and `robots.txt` reflect all published routes.
3. Confirm `node_modules/` and local editor metadata (`.idea/`) are excluded from version control.

---

## Related Resources

* **Main Repository:** [github.com/cipriano-salvatore/CommNode](https://github.com/CommNode)
* **Protocol Specification:** `docs/PROTOCOL.md` in the main CommNode repository
* **Security Policy:** `SECURITY.md` in the main CommNode repository
* **Release History:** `CHANGELOG.md` in the main CommNode repository

---

## License

Distributed under the terms specified in [LICENSE](LICENSE).