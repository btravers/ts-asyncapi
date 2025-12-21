# Change: Initialize VitePress website

## Why

We need a public-facing documentation site to host library docs. Starting with a VitePress scaffold keeps future docs work aligned with our monorepo and GitHub Pages deployment.

## What Changes

- Scaffold a VitePress site under website/ with build/preview scripts and workspace wiring
- Add a placeholder home page that says "Coming soon" and states the library's goal
- Add a short prompt file to capture what we want to achieve with the libraries for future content planning
- Ensure the site builds with existing CI/CD and Pages deployment

## Impact

- Affected specs: docs-site
- Affected code: website workspace (VitePress config, pages, prompt file)
