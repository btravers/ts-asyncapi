## 1. Package Setup

- [x] 1.1 Create packages/contract/package.json with Standard Schema dependency
- [x] 1.2 Add packages/contract/tsconfig.json extending tools/tsconfig
- [x] 1.3 Add build script using tsdown for dual CJS/ESM output
- [x] 1.4 Add vitest config for unit tests

## 2. Core Contract Types

- [x] 2.1 Define AsyncAPI-aligned types (Channel, Message, Operation, Server)
- [x] 2.2 Implement Standard Schema integration for validation library support
- [x] 2.3 Create type inference utilities for extracting schema types

## 3. Contract Builder API

- [x] 3.1 Implement defineContract() for contract initialization
- [x] 3.2 Implement defineChannel() for channel definitions
- [x] 3.3 Implement defineMessage() for message schema definitions with Standard Schema
- [x] 3.4 Implement defineOperation() for publish/subscribe operations
- [x] 3.5 Implement defineServer() for server metadata
- [x] 3.6 Implement defineParameter() and defineServerVariable() helpers

## 4. Type Safety

- [x] 4.1 Ensure full TypeScript inference for message payloads
- [x] 4.2 Add type tests to verify inference works correctly
- [x] 4.3 Validate contract structure at type level

## 5. Documentation and Tests

- [x] 5.1 Write unit tests for all builder functions
- [x] 5.2 Add JSDoc documentation to public API
- [x] 5.3 Create README with usage examples

## 6. Validation

- [x] 6.1 Run openspec validate add-contract-package --strict
