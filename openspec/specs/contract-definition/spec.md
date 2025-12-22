# contract-definition Specification

## Purpose

TBD - created by archiving change add-contract-package. Update Purpose after archive.

## Requirements

### Requirement: Contract Package Foundation

The repository SHALL include a @ts-asyncapi/contract package that provides the core contract definition API for type-safe AsyncAPI messaging.

#### Scenario: Package availability

- **WHEN** developers install @ts-asyncapi/contract
- **THEN** they can import contract builder functions and types

#### Scenario: Build output

- **WHEN** the package is built
- **THEN** it outputs dual CJS/ESM bundles with TypeScript declarations

### Requirement: AsyncAPI 3.0 Alignment

Contract definitions MUST align with AsyncAPI 3.0 specification structures including channels, messages, operations, and servers.

#### Scenario: AsyncAPI structure mapping

- **WHEN** defining contracts
- **THEN** the API surface mirrors AsyncAPI 3.0 concepts (channels, messages, operations, servers) for future spec generation compatibility

### Requirement: Standard Schema Integration

Message schemas MUST use Standard Schema to support any compatible validation library (Zod, Valibot, ArkType, etc.).

#### Scenario: Validation library agnosticism

- **WHEN** defining message schemas with Standard Schema-compatible validators
- **THEN** the contract accepts any Standard Schema implementation (Zod, Valibot, ArkType) without package-specific coupling

#### Scenario: Schema validation

- **WHEN** a schema is provided via Standard Schema
- **THEN** runtime validation can be performed using the underlying library's validation logic

### Requirement: Contract Builder API

The package MUST provide builder functions for defining contracts, channels, messages, and operations with full TypeScript inference.

#### Scenario: Contract definition

- **WHEN** calling defineContract()
- **THEN** a contract object is returned that can hold channels, messages, operations, and servers

#### Scenario: Channel definition

- **WHEN** calling defineChannel() with channel metadata
- **THEN** a typed channel definition is created aligned with AsyncAPI channel structure

#### Scenario: Message definition

- **WHEN** calling defineMessage() with a Standard Schema
- **THEN** a message definition is created with full type inference for the payload shape

#### Scenario: Operation definition

- **WHEN** calling defineOperation() for publish or subscribe
- **THEN** an operation is created linking channels and messages with type-safe references

#### Scenario: Server definition

- **WHEN** calling defineServer() with server metadata
- **THEN** a server definition is created for AsyncAPI server objects (optional, for connection details)

### Requirement: Type Inference

Message payload types MUST be fully inferred from schema definitions, enabling compile-time type safety for publishers and consumers.

#### Scenario: Payload type extraction

- **WHEN** a message is defined with a schema
- **THEN** TypeScript infers the exact payload type from the schema without manual type annotations

#### Scenario: Operation type safety

- **WHEN** operations reference messages
- **THEN** the operation is typed with the correct message payload for publish/subscribe

### Requirement: Testing and Documentation

The contract package MUST include comprehensive unit tests and JSDoc documentation for all public APIs.

#### Scenario: Unit test coverage

- **WHEN** running tests
- **THEN** all builder functions and type inference utilities are covered with passing tests

#### Scenario: API documentation

- **WHEN** developers use the package
- **THEN** JSDoc comments provide inline documentation with usage examples for all public functions
