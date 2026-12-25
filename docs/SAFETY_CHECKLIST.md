# Project safety checklist

Dedicated directory: the root of this repository (local folder `prince-portfolio`,
approved by the owner on 2026-12-25 in place of `~/development/prince-developer-portfolio`).

## Phase 0 checks

- [x] Working directory verified and approved by the owner
- [x] Directory was empty: no existing code, Git repository or symlinks
- [x] No other project directory listed, opened or searched
- [x] No credentials, `.env` files, SSH configuration or shell history accessed
- [x] Node, npm and Git already installed; no system-wide packages needed

## Rules for every phase

- Read and write project files only inside this directory.
- Use only original code, content and assets, or properly licensed packages.
- Label demonstration projects as demonstrations; never invent metrics, dates or job titles.
- Keep secrets out of the repository and out of `VITE_*` variables.
- Get the owner's explicit approval before any push, remote creation, settings change or deployment.

## Before the first commit

- [x] Only newly created portfolio files are present
- [x] Secret scan is clean
- [x] No symlinks or references to external projects
