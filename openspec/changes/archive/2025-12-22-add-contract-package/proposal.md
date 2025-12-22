# Change: Add contract package for AsyncAPI TypeScript contracts

## Why

We need a core contract definition system that enables type-safe AsyncAPI messaging, similar to how oRPC provides contracts for REST/OpenAPI. This package is the foundation for all ts-asyncapi functionality.

## What Changes

- Create @ts-asyncapi/contract package under packages/contract/
- Implement contract builder API (defineContract, defineChannel, defineMessage, defineOperation)
- Use Standard Schema for validation library agnosticism (Zod, Valibot, ArkType support)
- Align with AsyncAPI 3.0 spec structure (channels, messages, operations, servers)
- Provide full TypeScript inference for message schemas and operations
- Set up package build/test/typecheck infrastructure

## Impact

- Affected specs: contract-definition
- Affected code: packages/contract/ (new package)
- Foundation for future asyncapi-client, transport-specific client/worker packages
