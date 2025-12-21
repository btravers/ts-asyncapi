# repo-setup Specification

## Purpose

TBD - created by archiving change add-pnpm-monorepo. Update Purpose after archive.

## Requirements

### Requirement: pnpm Workspace Baseline

The repository SHALL use pnpm workspaces pinned to pnpm 10.26.x (or later compatible 10.x) with a root package marked private and type module. The pnpm version MUST be declared once in the root package.json, and the Node.js version MUST be declared once in .npmrc.

#### Scenario: Workspace install

- **WHEN** a contributor runs `pnpm install`
- **THEN** the package manager uses the pinned pnpm version and installs all workspace dependencies without npm/yarn lockfiles

#### Scenario: Toolchain pinning

- **WHEN** contributors install or run scripts
- **THEN** the pnpm version defined in the root package.json and the Node.js version defined in .npmrc are respected across the workspace

#### Scenario: Workspace layout

- **WHEN** workspaces are added under packages/_, tools/_, or samples/\*
- **THEN** they are discovered by pnpm-workspace.yaml and participate in shared lockfile and hoisting rules (no apps/\* folder is used)

### Requirement: Unified Package Versioning

All workspace packages SHALL share a single fixed version to maintain alignment across publishes, enforced through the changesets workflow.

#### Scenario: Version consistency

- **WHEN** versions are bumped for a release via changesets
- **THEN** every workspace package uses the same version number, avoiding divergent versions within the monorepo

### Requirement: Turborepo Task Orchestration

Build, lint, test, and typecheck tasks MUST be orchestrated via turbo pipelines with caching enabled.

#### Scenario: Pipeline execution

- **WHEN** running `pnpm build`, `pnpm test`, or `pnpm typecheck`
- **THEN** turbo executes the corresponding pipeline targets with cache hits across packages where inputs are unchanged

### Requirement: Dependency Catalog and Pinning

Dependencies SHALL be managed via pnpm catalog with fixed (non-range) versions to ensure deterministic installs across the monorepo.

#### Scenario: Catalog usage

- **WHEN** adding or updating dependencies
- **THEN** package versions are declared in the pnpm catalog and consumed as fixed versions (no semver ranges), ensuring consistent installs across workspaces

### Requirement: Continuous Integration via GitHub Actions

Continuous integration MUST run on GitHub Actions with distinct jobs for format, lint, type checking, unit tests, integration tests, and build.

#### Scenario: CI workflow

- **WHEN** CI runs on push or pull request
- **THEN** GitHub Actions executes separate jobs for format, lint, typecheck, test, integration test, and build, failing the workflow if any job fails

#### Scenario: Reusable setup composite

- **WHEN** CI jobs run
- **THEN** they consume a shared composite action named "Setup Node.js and pnpm" that sets up pnpm (with cache) and installs dependencies using `pnpm install --frozen-lockfile`

### Requirement: Lint and Format Tooling

Code quality MUST use oxlint for linting and oxfmt for formatting, with sort-package-json maintaining package.json ordering. oxfmt SHALL exclude package.json files and generated lockfiles to avoid conflicts with sort-package-json and preserve lockfile determinism.

#### Scenario: Lint and format commands

- **WHEN** running `pnpm lint` or `pnpm format`
- **THEN** oxlint and oxfmt execute from the root with consistent rules across all packages, package.json files are normalized via sort-package-json, and oxfmt skips package.json and lockfiles

### Requirement: Monorepo Dependency Hygiene

Monorepo dependency hygiene MUST be enforced with knip to detect unused or missing imports/exports and dead files across workspaces.

#### Scenario: Knip verification

- **WHEN** running the quality checks
- **THEN** knip validates the workspace graph and fails if unused/missing exports or orphaned files are detected

### Requirement: Git Hooks and Commit Standards

Git hooks MUST be managed by lefthook and commits MUST be validated by commitlint using the conventional config.

#### Scenario: Pre-commit enforcement

- **WHEN** a contributor commits changes
- **THEN** lefthook runs configured checks (format/lint/typecheck) and commit messages are validated by commitlint against the conventional commit rules

### Requirement: Changesets Release Workflow

Versioning and publishing MUST be coordinated via changesets using the `changeset` and `changeset version/publish` commands.

#### Scenario: Release preparation

- **WHEN** preparing a release
- **THEN** changesets are added and applied to bump versions and changelogs before publish, following the root scripts

#### Scenario: Release automation

- **WHEN** changes land on the master branch and the CI pipeline succeeds
- **THEN** a GitHub Actions workflow runs the changesets publish step to release packages

### Requirement: Dependency Maintenance Automation

Dependency freshness for both Node.js packages and GitHub Actions MUST be maintained via Dependabot.

#### Scenario: Dependabot updates

- **WHEN** dependency updates are available
- **THEN** Dependabot opens pull requests for Node.js dependencies and GitHub Actions versions to keep the toolchain current

### Requirement: Root Website Package

A website package SHALL live at the repository root (e.g., website/) to host documentation and examples for the monorepo libraries.

#### Scenario: Website workspace

- **WHEN** installing or running workspace scripts
- **THEN** the website package participates as a workspace (discovered by pnpm-workspace.yaml) and can consume local packages for docs/demos

#### Scenario: Website deployment

- **WHEN** publishing the website
- **THEN** it is deployed to GitHub Pages via a GitHub Actions workflow

### Requirement: Tooling Configuration Package

Shared TypeScript configurations and other tooling presets SHALL reside under tools/\* to be consumed by all packages.

#### Scenario: Shared tsconfig

- **WHEN** packages extend the base TypeScript configuration
- **THEN** they reference a tools workspace (e.g., tools/tsconfig) to ensure consistent compiler options across the monorepo with strict settings enabled (e.g., strict, noImplicitAny, strictNullChecks, noUncheckedIndexedAccess)

### Requirement: Samples Workspace

Example implementations SHALL be provided under samples/\* to demonstrate concrete scenarios using the libraries.

#### Scenario: Sample applications

- **WHEN** contributors explore samples/\*
- **THEN** they find runnable examples that consume the libraries via workspace links, illustrating real-world usage without introducing an apps/\* folder
