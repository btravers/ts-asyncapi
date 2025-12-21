# ts-asyncapi Library Goals & Vision

## What We Want to Achieve

**ts-asyncapi** aims to bring the same first-class contract experience that [oRPC](https://github.com/unnoq/orpc) provides for REST/OpenAPI to the AsyncAPI ecosystem.

### Core Objectives

1. **End-to-End Type Safety**
   - Define message contracts once in TypeScript
   - Get full type inference for publishers and consumers
   - Catch mismatches at compile time, not runtime

2. **AsyncAPI 3.0 Generation**
   - Automatically generate AsyncAPI specifications from TypeScript contracts
   - Maintain single source of truth in code
   - Enable tooling and documentation from generated specs

3. **Multi-Transport Support**
   - AMQP/RabbitMQ (continuing amqp-contract)
   - Kafka
   - SQS/SNS
   - MQTT
   - BullMQ
   - Async HTTP callbacks
   - Extensible architecture for additional transports

4. **Developer Experience**
   - Autocomplete for message schemas and operations
   - Refactoring support across publishers and consumers
   - Clear error messages
   - Minimal boilerplate

5. **Schema Validation**
   - Support multiple validation libraries (Zod, Valibot, ArkType)
   - Runtime validation at message boundaries
   - Type-safe validation errors

6. **Framework Integration**
   - First-class NestJS support (like amqp-contract)
   - Standalone client/worker patterns
   - Flexible enough for any Node.js framework

### Evolution from amqp-contract

**amqp-contract** proved the concept for AMQP/RabbitMQ. **ts-asyncapi** generalizes this approach:

- Abstract transport layer to support multiple protocols
- Unified contract definition across transports
- Shared patterns for publishers/consumers regardless of transport
- Transport-specific optimizations where needed

### Success Criteria

- TypeScript developers can define async contracts without learning AsyncAPI spec details
- Generated AsyncAPI specs are valid and complete
- Adding a new transport requires minimal code changes in user contracts
- Migration from amqp-contract is straightforward
- DX feels as natural as defining REST endpoints with oRPC

### Non-Goals

- Not a message broker implementation
- Not a replacement for transport-specific libraries (but wraps them)
- Not focused on AsyncAPI spec authoring tools (generate from code instead)

---

This document should guide feature decisions and documentation content as we build out the library.
