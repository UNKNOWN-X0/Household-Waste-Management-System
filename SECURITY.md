# Security policy

Household Waste Management System is a static site: one HTML page, its scripts, styles, bundled fonts and a printable sign, served by GitHub Pages. There is no server code, no account and no database.

What matters most here is **privacy of the household**. The site keeps only the language choice and the Phase 2 checklist ticks, in the browser's local storage, and sends nothing anywhere. Any way for that data, or anything about the visitor, to leave the browser, or for the page to load code or content from another site, is a vulnerability, not a bug.

## Supported versions

Only the live site and the `main` branch are supported. Fixes go to the live site; old versions are not patched.

## How the code is checked

- **No outside requests:** the Checks workflow fails if the page, a stylesheet or a script loads anything from another site, so the page uses only its own files, fonts included. Links to sources open other sites only when clicked.
- **Tests:** the browser suite runs in Chromium and WebKit on every push and pull request, and the deploy waits for it.
- **Secrets:** secret scanning and push protection are on.
- **Merging:** `main` is protected. Changes go in only through a pull request with the `checks` and `browser` jobs passing; force pushes and deleting `main` are blocked.

## Reporting a vulnerability

Report it privately through [GitHub's private vulnerability reporting](https://github.com/UNKNOWN-X0/Household-Waste-Management-System/security/advisories/new) (Security tab → Report a vulnerability). Please do not open a public issue. Say which part of the page, which browser, what could leave the browser or be loaded from elsewhere, and the steps to reproduce.

You can expect a first reply within a week. Once a fix is live, the advisory is published with credit to you unless you prefer otherwise.
