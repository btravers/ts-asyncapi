## 1. Monorepo Scaffolding

- [x] 1.1 Create root package.json with pnpm@10.x packageManager, type module, and turbo/lint/format/release scripts
- [x] 1.2 Add pnpm-workspace.yaml covering packages/_, tools/_, samples/\*, website
- [x] 1.3 Add turbo.json pipeline for build, test, lint, format, typecheck with caching
- [x] 1.4 Create workspace directories (packages/, tools/, samples/, website/)

## 2. Quality and Hooks

- [x] 2.1 Configure oxlint (.oxlintrc.json) and setup exclusions
- [x] 2.2 Add lefthook config for pre-commit (format+lint+sort-package-json) and commit-msg
- [x] 2.3 Configure commitlint with conventional config

## 3. Release Workflow

- [x] 3.1 Add changeset config with fixed version policy
- [x] 3.2 Add .changeset/README.md and .gitignore

## 4. CI/CD and Deployment

- [x] 4.1 Add GitHub Actions composite action for Node.js + pnpm setup
- [x] 4.2 Add CI workflow with format, lint, typecheck, test, integration test, build, knip jobs
- [x] 4.3 Add release workflow triggering on master after successful CI
- [x] 4.4 Add website deployment workflow to GitHub Pages

## 5. Tooling and Dependencies

- [x] 5.1 Add .npmrc with Node version pinning and pnpm settings
- [x] 5.2 Add pnpm-workspace.yaml with catalog for dependencies
- [x] 5.3 Add tools/tsconfig with strict TypeScript settings
- [x] 5.4 Update dependabot.yml with npm and GitHub Actions schedule

## 6. Validation

- [x] 6.1 Run openspec validate add-pnpm-monorepo --strict
