/**
 * Basic usage example demonstrating contract creation and AsyncAPI generation
 * This example shows a simple e-commerce event system using multiple protocols
 */

// Mock validators for demonstration (normally you'd use zod, yup, or joi)
class SimpleValidator {
  constructor(public schema: any) {}

  validate(data: unknown): { success: boolean; data?: unknown; errors?: any[] } {
    // Simple validation - in production use actual validation libraries
    if (typeof data === 'object' && data !== null) {
      return { success: true, data };
    }
    return { success: false, errors: [{ path: [], message: 'Invalid data' }] };
  }

  parse(data: unknown): unknown {
    const result = this.validate(data);
    if (!result.success) {
      throw new Error('Validation failed');
    }
    return result.data;
  }

  toJsonSchema(): object {
    return this.schema;
  }
}

// Example schemas
const userCreatedSchema = {
  type: 'object',
  properties: {
    userId: { type: 'string' },
    email: { type: 'string', format: 'email' },
    createdAt: { type: 'string', format: 'date-time' },
  },
  required: ['userId', 'email', 'createdAt'],
};

const orderPlacedSchema = {
  type: 'object',
  properties: {
    orderId: { type: 'string' },
    userId: { type: 'string' },
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          productId: { type: 'string' },
          quantity: { type: 'number' },
          price: { type: 'number' },
        },
      },
    },
    total: { type: 'number' },
  },
  required: ['orderId', 'userId', 'items', 'total'],
};

const paymentProcessedSchema = {
  type: 'object',
  properties: {
    paymentId: { type: 'string' },
    orderId: { type: 'string' },
    amount: { type: 'number' },
    status: { type: 'string', enum: ['success', 'failed'] },
  },
  required: ['paymentId', 'orderId', 'amount', 'status'],
};

// Import the library components
import {
  amqpPublish,
  kafkaPublish,
  kafkaSubscribe,
  httpCallback,
  createAsyncApiBuilder,
} from '../src/index';

// Create contracts for different protocols

// 1. AMQP/RabbitMQ for user events
const userCreatedContract = amqpPublish({
  channel: 'user.created',
  validator: new SimpleValidator(userCreatedSchema) as any,
  exchange: 'users',
  routingKey: 'user.created',
  exchangeType: 'topic',
  description: 'Published when a new user registers',
  summary: 'User Registration Event',
  tags: ['user', 'authentication'],
});

// 2. Kafka for order events
const orderPlacedPublish = kafkaPublish({
  topic: 'orders',
  validator: new SimpleValidator(orderPlacedSchema) as any,
  partitionKey: 'userId',
  description: 'Published when a customer places an order',
  summary: 'Order Placed Event',
  tags: ['order', 'commerce'],
});

const orderPlacedSubscribe = kafkaSubscribe({
  topic: 'orders',
  validator: new SimpleValidator(orderPlacedSchema) as any,
  groupId: 'order-processor',
  description: 'Subscribe to order events for processing',
  summary: 'Order Processing Subscription',
  tags: ['order', 'processing'],
});

// 3. HTTP Callback for payment webhooks
const paymentWebhook = httpCallback({
  url: 'https://api.example.com/webhooks/payment',
  method: 'POST',
  validator: new SimpleValidator(paymentProcessedSchema) as any,
  description: 'Webhook called when payment is processed',
  summary: 'Payment Processing Webhook',
  tags: ['payment', 'webhook'],
  headers: {
    'Content-Type': 'application/json',
    'X-Webhook-Secret': 'secret-key',
  },
});

// Validate messages
console.log('=== Message Validation ===\n');

const userMessage = {
  userId: 'usr-123',
  email: 'john@example.com',
  createdAt: new Date().toISOString(),
};

console.log('User message validation:', userCreatedContract.validate(userMessage));

const orderMessage = {
  orderId: 'ord-456',
  userId: 'usr-123',
  items: [
    { productId: 'prod-1', quantity: 2, price: 29.99 },
    { productId: 'prod-2', quantity: 1, price: 49.99 },
  ],
  total: 109.97,
};

console.log('Order message validation:', orderPlacedPublish.validate(orderMessage));

// Generate AsyncAPI documentation
console.log('\n=== AsyncAPI Document Generation ===\n');

const asyncApiBuilder = createAsyncApiBuilder({
  title: 'E-Commerce Event API',
  version: '1.0.0',
  description: 'Event-driven API for e-commerce platform',
});

// Add servers
asyncApiBuilder
  .addServer('rabbitmq-production', {
    url: 'amqp://rabbitmq.example.com:5672',
    protocol: 'amqp',
    protocolVersion: '0.9.1',
    description: 'Production RabbitMQ server for user events',
  })
  .addServer('kafka-production', {
    url: 'kafka://kafka.example.com:9092',
    protocol: 'kafka',
    protocolVersion: '2.8.0',
    description: 'Production Kafka cluster for order events',
  });

// Add contracts
asyncApiBuilder
  .addContract(userCreatedContract)
  .addContract(orderPlacedPublish)
  .addContract(orderPlacedSubscribe)
  .addContract(paymentWebhook);

// Build and display
const asyncApiDoc = asyncApiBuilder.build();
console.log(JSON.stringify(asyncApiDoc, null, 2));

// Export document to JSON string (pretty-printed)
console.log('\n=== JSON Export ===\n');
const jsonDoc = asyncApiBuilder.toJSON();
console.log('Document exported successfully. Length:', jsonDoc.length, 'characters');
