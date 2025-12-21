# docs-site Specification

## Purpose

TBD - created by archiving change add-vitepress-website. Update Purpose after archive.

## Requirements

### Requirement: VitePress Website Workspace

The repository SHALL include a VitePress-based website under website/ with scripts to develop, build, and preview. The site MUST be configured with TypeScript for config and content.

#### Scenario: Workspace setup

- **WHEN** contributors run website scripts
- **THEN** `pnpm --filter website dev|build|preview` works using VitePress with TypeScript support

#### Scenario: TypeScript configuration

- **WHEN** the VitePress site is configured
- **THEN** config files (vite.config.ts, .vitepress/config.ts) and any custom components use TypeScript

### Requirement: Placeholder Home Page

The website SHALL render a landing page stating "Coming soon" and summarizing what the ts-asyncapi library aims to do: provide first-class AsyncAPI contracts for TypeScript across transports (AMQP/RabbitMQ, Kafka, SQS/SNS, MQTT, BullMQ, async HTTP callbacks, and more), continuing the amqp-contract lineage.

#### Scenario: Landing content

- **WHEN** the site is built
- **THEN** the home page shows a "Coming soon" message and a brief description of the library purpose, mentioning continuity from amqp-contract and coverage of multiple AsyncAPI transports

### Requirement: Library Goals Prompt

The website SHALL include a prompt document to capture what we want to achieve with the libraries for future documentation.

#### Scenario: Prompt availability

- **WHEN** contributors open the prompt document in the website workspace
- **THEN** they find a concise prompt outlining desired outcomes and themes for the libraries

### Requirement: Build and Deployment Compatibility

The website MUST build successfully in CI and remain compatible with the existing GitHub Pages deployment workflow.

#### Scenario: CI build

- **WHEN** CI runs the website build
- **THEN** the build completes without errors and produces output in website/dist suitable for the Pages workflow
