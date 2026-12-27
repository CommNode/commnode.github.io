# Contributing to commnode.github.io

Thank you for helping improve the official website and documentation for **CommNode**. Contributions such as fixing typos, updating outdated instructions, repairing broken links, or improving accessibility and layout are always welcome.

---

## Ways to Contribute

- **Report issues:** open an issue for broken links, typos, layout glitches, or outdated documentation.
- **Update content:** align pages in `pages/` and `index.html` with the latest CommNode release.
- **Improve styles or scripts:** submit clean, focused updates under `style/` and `script/`.
- **Keep SEO & routing accurate:** update `sitemap.xml` and `robots.txt` whenever routes change.

---

## Local Setup

1. Fork the repository, then clone your fork:

   ```bash
   git clone https://github.com/<cipriano-salvatore>/commnode.github.io.git
   cd commnode.github.io
   ```

2. Install dependencies (if using scripts defined in `package.json`):

   ```bash
   npm install
   ```

3. Preview the site locally by opening `index.html` in a browser or running the local server script defined in `package.json`.

---

## Pull Request Workflow

1. Create a branch from `main`:

   ```bash
   git checkout -b docs/short-description
   ```

2. Make minimal, focused changes. Keep HTML semantic, CSS maintainable, and links relative where possible.
3. Verify that all internal links, images (`Logo.png`), stylesheets (`style/`), and scripts (`script/`) load correctly.
4. Do not commit `node_modules/`, `.idea/`, or temporary build artifacts.
5. Commit with a clear message (e.g. `docs: update v1.0.0 protocol links` or `fix: correct navigation link in pages/`).
6. Open a Pull Request describing what changed and why.

---

## Related Project

For bug reports, feature requests, or security vulnerabilities in the CommNode application itself, please refer to the main repository: [github.com/cipriano-salvatore/CommNode](https://github.com/CommNode).