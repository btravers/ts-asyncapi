# ts-asyncapi

Type-safe tooling for AsyncAPI specifications.

## Quick Start

### Prerequisites

- Node.js (pinned in `.npmrc`)
- pnpm 10.26.x (pinned in `package.json`)

### Installation

```bash
pnpm install
```

## Workspace Structure

- **packages/** — Core libraries and packages
- **tools/tsconfig** — Shared TypeScript configurations (strict mode)
- **samples/** — Example implementations demonstrating library usage
- **website/** — Documentation site deployed to GitHub Pages

## Common Commands

### Development

```bash
pnpm dev           # Run dev task across all packages
pnpm build         # Build all packages
pnpm typecheck     # Type check all packages
```

### Quality

```bash
pnpm lint          # Lint code
pnpm format        # Format and sort package.json files
pnpm sort-package-json  # Sort all package.json files
pnpm knip          # Check for unused/dead code
```

### Testing

```bash
pnpm test                # Run unit tests
pnpm test:integration    # Run integration tests
```

### Release

```bash
pnpm changeset         # Add a changeset
pnpm version           # Bump versions based on changesets
pnpm release           # Build and publish packages
```

## Contributing

This project uses:

- **pnpm** for package management with a unified lockfile
- **turbo** for task orchestration and caching
- **oxlint/oxfmt** for code quality
- **TypeScript** with strict settings (see `tools/tsconfig`)
- **commitlint** for conventional commits (via lefthook)
- **changesets** for versioning and releases

Git hooks (lefthook) run format/lint/sort checks on commit. Commit messages must follow [Conventional Commits](https://www.conventionalcommits.org/).

### CI/CD

- **CI Workflow**: Runs on push/PR to master; jobs for format, lint, typecheck, test, integration test, build, and knip
- **Release**: Auto-publishes on master after successful CI using changesets
- **Website**: Auto-deploys to GitHub Pages on push to master

## License

MIT
