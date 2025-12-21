# ts-asyncapi

A TypeScript contract library for multiple messaging systems with AsyncAPI generation support.

## Features

- 🔐 **Type-safe contracts** - Define message contracts with TypeScript type inference
- 🔄 **Multiple protocols** - Support for AMQP/RabbitMQ, Kafka, SNS/SQS, Redis, BullMQ, MQTT, and HTTP callbacks
- ✅ **Flexible validation** - Use Zod, Yup, Joi, or any validation library
- 📄 **AsyncAPI generation** - Automatically generate AsyncAPI 2.6.0 documentation
- 🎯 **Protocol-specific bindings** - Native support for protocol-specific features

## Installation

```bash
npm install ts-asyncapi
```

You'll also need to install at least one validation library:

```bash
# For Zod
npm install zod

# For Yup
npm install yup

# For Joi
npm install joi
```

## Quick Start

### Define a contract with Zod

```typescript
import { z } from 'zod';
import { zodValidator, amqpPublish } from 'ts-asyncapi';

// Define your message schema
const userCreatedSchema = z.object({
  userId: z.string(),
  email: z.string().email(),
  createdAt: z.string().datetime(),
});

// Create a contract
const userCreatedContract = amqpPublish({
  channel: 'user.created',
  validator: zodValidator(userCreatedSchema),
  exchange: 'events',
  routingKey: 'user.created',
  exchangeType: 'topic',
  description: 'Published when a new user is created',
  tags: ['user', 'authentication'],
});

// Validate a message
const isValid = userCreatedContract.validate({
  userId: '123',
  email: 'user@example.com',
  createdAt: new Date().toISOString(),
});

// Parse and get typed data
const data = userCreatedContract.parse({
  userId: '123',
  email: 'user@example.com',
  createdAt: new Date().toISOString(),
});
```

### Generate AsyncAPI documentation

```typescript
import { createAsyncApiBuilder } from 'ts-asyncapi';

const builder = createAsyncApiBuilder({
  title: 'My API',
  version: '1.0.0',
  description: 'My messaging API',
});

builder
  .addContract(userCreatedContract)
  .addServer('production', {
    url: 'amqp://rabbitmq.example.com',
    protocol: 'amqp',
    description: 'Production RabbitMQ server',
  });

// Get AsyncAPI document as JSON
const asyncApiDoc = builder.toJSON();
console.log(asyncApiDoc);
```

## Supported Protocols

### AMQP/RabbitMQ

```typescript
import { amqpPublish, amqpSubscribe } from 'ts-asyncapi';

const publishContract = amqpPublish({
  channel: 'orders.created',
  validator: zodValidator(orderSchema),
  exchange: 'orders',
  routingKey: 'orders.created',
  exchangeType: 'topic',
});

const subscribeContract = amqpSubscribe({
  channel: 'orders.created',
  validator: zodValidator(orderSchema),
  queue: 'order-processor',
  exchange: 'orders',
  routingKey: 'orders.created',
});
```

### Kafka

```typescript
import { kafkaPublish, kafkaSubscribe } from 'ts-asyncapi';

const publishContract = kafkaPublish({
  topic: 'user-events',
  validator: zodValidator(userEventSchema),
  partitionKey: 'userId',
});

const subscribeContract = kafkaSubscribe({
  topic: 'user-events',
  validator: zodValidator(userEventSchema),
  groupId: 'user-event-processor',
});
```

### SNS/SQS

```typescript
import { snsPublish, sqsSubscribe } from 'ts-asyncapi';

const publishContract = snsPublish({
  channel: 'notifications',
  validator: zodValidator(notificationSchema),
  topicArn: 'arn:aws:sns:us-east-1:123456789:notifications',
});

const subscribeContract = sqsSubscribe({
  channel: 'notifications',
  validator: zodValidator(notificationSchema),
  queueUrl: 'https://sqs.us-east-1.amazonaws.com/123456789/notifications',
});
```

### Redis Pub/Sub

```typescript
import { redisPublish, redisSubscribe } from 'ts-asyncapi';

const publishContract = redisPublish({
  channel: 'cache-invalidation',
  validator: zodValidator(cacheInvalidationSchema),
});

const subscribeContract = redisSubscribe({
  channel: 'cache-invalidation',
  validator: zodValidator(cacheInvalidationSchema),
  pattern: 'cache-*',
});
```

### BullMQ

```typescript
import { bullmqPublish, bullmqSubscribe } from 'ts-asyncapi';

const publishContract = bullmqPublish({
  queueName: 'email-queue',
  jobName: 'send-email',
  validator: zodValidator(emailJobSchema),
});

const subscribeContract = bullmqSubscribe({
  queueName: 'email-queue',
  validator: zodValidator(emailJobSchema),
});
```

### MQTT

```typescript
import { mqttPublish, mqttSubscribe } from 'ts-asyncapi';

const publishContract = mqttPublish({
  topic: 'sensors/temperature',
  validator: zodValidator(temperatureSchema),
  qos: 1,
  retain: true,
});

const subscribeContract = mqttSubscribe({
  topic: 'sensors/temperature',
  validator: zodValidator(temperatureSchema),
  qos: 1,
});
```

### HTTP Callbacks

```typescript
import { httpCallback } from 'ts-asyncapi';

const callbackContract = httpCallback({
  url: 'https://example.com/webhooks/payment',
  method: 'POST',
  validator: zodValidator(paymentWebhookSchema),
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## Validation Libraries

### Zod

```typescript
import { z } from 'zod';
import { zodValidator } from 'ts-asyncapi';

const schema = z.object({
  name: z.string(),
  age: z.number().min(0),
});

const validator = zodValidator(schema);
```

### Yup

```typescript
import * as yup from 'yup';
import { yupValidator } from 'ts-asyncapi';

const schema = yup.object({
  name: yup.string().required(),
  age: yup.number().min(0).required(),
});

const validator = yupValidator(schema);
```

### Joi

```typescript
import Joi from 'joi';
import { joiValidator } from 'ts-asyncapi';

const schema = Joi.object({
  name: Joi.string().required(),
  age: Joi.number().min(0).required(),
});

const validator = joiValidator(schema);
```

## API Reference

### Core Types

- `Protocol` - Enum of supported protocols
- `OperationType` - Enum of operation types (publish, subscribe, request, reply)
- `Contract` - Main contract class
- `Validator` - Base validator interface

### Protocol Functions

- `amqpPublish()` / `amqpSubscribe()` - AMQP/RabbitMQ contracts
- `kafkaPublish()` / `kafkaSubscribe()` - Kafka contracts
- `snsPublish()` / `sqsSubscribe()` - SNS/SQS contracts
- `redisPublish()` / `redisSubscribe()` - Redis contracts
- `bullmqPublish()` / `bullmqSubscribe()` - BullMQ contracts
- `mqttPublish()` / `mqttSubscribe()` - MQTT contracts
- `httpCallback()` - HTTP callback contracts

### Validator Functions

- `zodValidator()` - Zod validator adapter
- `yupValidator()` - Yup validator adapter
- `joiValidator()` - Joi validator adapter

### AsyncAPI Builder

- `createAsyncApiBuilder()` - Create an AsyncAPI document builder
- `builder.addContract()` - Add a contract to the document
- `builder.addContracts()` - Add multiple contracts
- `builder.addServer()` - Add a server definition
- `builder.build()` - Build the AsyncAPI document
- `builder.toJSON()` - Get the document as JSON string

## Project Origin

This project is inspired by [amqp-contract](https://github.com/btravers/amqp-contract), which provides contracts specifically for RabbitMQ. The goal of `ts-asyncapi` is to extend this pattern to support multiple messaging systems while maintaining the same level of type safety and validation flexibility.

## License

MIT © Benoit Travers