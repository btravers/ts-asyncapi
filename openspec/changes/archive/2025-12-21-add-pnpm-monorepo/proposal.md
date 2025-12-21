# Change: Initialize pnpm monorepo with amqp-contract conventions

## Why

We need a consistent monorepo toolchain (pnpm, turbo, lint/format, commit hooks, release) matching the established patterns used in amqp-contract to standardize builds and automation for ts-asyncapi.

## What Changes

- Scaffold pnpm workspace with root package metadata and package manager pin aligned to amqp-contract (pnpm 10.x, type module)
- Add turborepo task pipeline for build/test/typecheck/lint/format
- Set up lint/format baseline with oxlint/oxfmt and package sorting
- Install git hook automation via lefthook and commit validation via commitlint
- Add changesets-driven release/versioning workflow

## Impact

- Affected specs: repo-setup
- Affected code: repository root tooling (package.json, pnpm-workspace.yaml, turbo.json, changeset config, lint/format configs, hooks)
