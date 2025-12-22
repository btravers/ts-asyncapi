# @ts-asyncapi/contract

Type-safe AsyncAPI contract builder for TypeScript.

## Features

- 🎯 **AsyncAPI 3.0 alignment** — Contract structure maps to AsyncAPI spec
- 🔒 **Full type safety** — Complete TypeScript inference for message payloads
- 🔌 **Standard Schema support** — Use any validation library (Zod, Valibot, ArkType)
- 🚀 **Zero runtime overhead** — Builder functions are identity functions for type inference

## Installation

```bash
pnpm add @ts-asyncapi/contract
```

## Usage

### Define Messages

```typescript
import { defineMessage } from '@ts-asyncapi/contract';
import { z } from 'zod';

const orderCreatedMessage = defineMessage({
  payload: z.object({
    orderId: z.string(),
    amount: z.number(),
    items: z.array(
      z.object({
        productId: z.string(),
        quantity: z.number(),
      }),
    ),
  }),
  contentType: 'application/json',
  summary: 'Order created event',
});
```

### Define Channels

```typescript
import { defineChannel } from '@ts-asyncapi/contract';

const ordersChannel = defineChannel({
  address: 'orders/{orderId}',
  description: 'Order events channel',
  parameters: {
    orderId: {
      description: 'Unique order identifier',
    },
  },
  messages: {
    orderCreated: orderCreatedMessage,
  },
});
```

### Define Operations

```typescript
import { defineOperation } from '@ts-asyncapi/contract';

const publishOrderOperation = defineOperation({
  action: 'send',
  channel: 'orders',
  messages: [orderCreatedMessage],
  summary: 'Publish order created event',
});

const subscribeOrderOperation = defineOperation({
  action: 'receive',
  channel: 'orders',
  messages: [orderCreatedMessage],
  summary: 'Subscribe to order events',
});
```

### Define Complete Contract

```typescript
import { defineContract, defineServer } from '@ts-asyncapi/contract';

const contract = defineContract({
  channels: {
    orders: ordersChannel,
  },
  operations: {
    publishOrder: publishOrderOperation,
    subscribeOrder: subscribeOrderOperation,
  },
  servers: {
    production: defineServer({
      host: 'rabbitmq.example.com',
      protocol: 'amqp',
      protocolVersion: '0.9.1',
      description: 'Production RabbitMQ server',
    }),
  },
});
```

## Type Inference

The contract builder provides full TypeScript type inference:

```typescript
import type { InferMessagePayload, InferOperationMessage } from '@ts-asyncapi/contract';

// Extract message payload type
type OrderPayload = InferMessagePayload<typeof orderCreatedMessage>;
// { orderId: string; amount: number; items: Array<{...}>; }

// Extract operation message type
type PublishPayload = InferOperationMessage<typeof publishOrderOperation>;
// { orderId: string; amount: number; items: Array<{...}>; }
```

## Validation Library Support

The contract package uses [Standard Schema](https://github.com/standard-schema/standard-schema) for validation library agnosticism:

```typescript
// Use Zod
import { z } from 'zod';
const zodMessage = defineMessage({ payload: z.object({ id: z.string() }) });

// Use Valibot
import * as v from 'valibot';
const valibotMessage = defineMessage({ payload: v.object({ id: v.string() }) });

// Use ArkType
import { type } from 'arktype';
const arktypeMessage = defineMessage({ payload: type({ id: 'string' }) });
```

## API Reference

### `defineContract(contract)`

Create a complete AsyncAPI contract.

### `defineChannel(channel)`

Define an AsyncAPI channel with address and optional parameters.

### `defineMessage(message)`

Define a message with Standard Schema validation.

### `defineOperation(operation)`

Define a send or receive operation.

### `defineServer(server)`

Define an AsyncAPI server.

### `defineParameter(parameter)`

Define a channel parameter.

### `defineServerVariable(variable)`

Define a server variable.

## License

MIT
