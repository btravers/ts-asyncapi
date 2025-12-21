import { createAsyncApiBuilder } from './builder';
import { createContract } from '../core/contract';
import { Protocol, OperationType } from '../core/types';
import { BaseValidator, ValidationResult } from '../core/validator';

class MockValidator extends BaseValidator<any> {
  validate(data: unknown): ValidationResult {
    return { success: true, data };
  }

  parse(data: unknown): unknown {
    return data;
  }

  toJsonSchema(): object {
    return { type: 'object', properties: { test: { type: 'string' } } };
  }
}

describe('AsyncApiBuilder', () => {
  const mockValidator = new MockValidator({});

  describe('basic functionality', () => {
    it('should create a builder with basic info', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
        description: 'Test description',
      });

      const doc = builder.build();

      expect(doc.asyncapi).toBe('2.6.0');
      expect(doc.info.title).toBe('Test API');
      expect(doc.info.version).toBe('1.0.0');
      expect(doc.info.description).toBe('Test description');
    });

    it('should build document with no servers if none added', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const doc = builder.build();
      expect(doc.servers).toBeUndefined();
    });

    it('should add servers to document', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      builder.addServer('production', {
        url: 'amqp://rabbitmq.example.com',
        protocol: 'amqp',
        description: 'Production server',
      });

      const doc = builder.build();
      expect(doc.servers).toBeDefined();
      expect(doc.servers!.production.url).toBe('amqp://rabbitmq.example.com');
      expect(doc.servers!.production.protocol).toBe('amqp');
    });
  });

  describe('contract handling', () => {
    it('should add a single contract', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract = createContract({
        channel: 'user.created',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.AMQP,
          exchange: 'events',
          routingKey: 'user.created',
        },
        validator: mockValidator,
      });

      builder.addContract(contract);
      const doc = builder.build();

      expect(doc.channels['user.created']).toBeDefined();
      expect(doc.channels['user.created'].publish).toBeDefined();
    });

    it('should add multiple contracts', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract1 = createContract({
        channel: 'user.created',
        operationType: OperationType.PUBLISH,
        protocol: { protocol: Protocol.AMQP, exchange: 'events' },
        validator: mockValidator,
      });

      const contract2 = createContract({
        channel: 'user.updated',
        operationType: OperationType.PUBLISH,
        protocol: { protocol: Protocol.AMQP, exchange: 'events' },
        validator: mockValidator,
      });

      builder.addContracts([contract1, contract2]);
      const doc = builder.build();

      expect(doc.channels['user.created']).toBeDefined();
      expect(doc.channels['user.updated']).toBeDefined();
    });

    it('should handle both publish and subscribe operations on same channel', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const publishContract = createContract({
        channel: 'orders',
        operationType: OperationType.PUBLISH,
        protocol: { protocol: Protocol.KAFKA, topic: 'orders' },
        validator: mockValidator,
      });

      const subscribeContract = createContract({
        channel: 'orders',
        operationType: OperationType.SUBSCRIBE,
        protocol: { protocol: Protocol.KAFKA, topic: 'orders' },
        validator: mockValidator,
      });

      builder.addContract(publishContract).addContract(subscribeContract);
      const doc = builder.build();

      expect(doc.channels.orders.publish).toBeDefined();
      expect(doc.channels.orders.subscribe).toBeDefined();
    });
  });

  describe('protocol-specific bindings', () => {
    it('should add AMQP bindings', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract = createContract({
        channel: 'user.created',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.AMQP,
          exchange: 'events',
          routingKey: 'user.created',
          exchangeType: 'topic',
        },
        validator: mockValidator,
      });

      builder.addContract(contract);
      const doc = builder.build();

      expect(doc.channels['user.created'].bindings).toBeDefined();
      expect((doc.channels['user.created'].bindings as any).amqp).toBeDefined();
    });

    it('should add Kafka bindings', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract = createContract({
        channel: 'orders',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.KAFKA,
          topic: 'orders',
          partitionKey: 'orderId',
        },
        validator: mockValidator,
      });

      builder.addContract(contract);
      const doc = builder.build();

      expect(doc.channels.orders.bindings).toBeDefined();
      expect((doc.channels.orders.bindings as any).kafka).toBeDefined();
    });

    it('should add MQTT bindings', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract = createContract({
        channel: 'sensors/temp',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.MQTT,
          topic: 'sensors/temp',
          qos: 1,
          retain: true,
        },
        validator: mockValidator,
      });

      builder.addContract(contract);
      const doc = builder.build();

      expect(doc.channels['sensors/temp'].bindings).toBeDefined();
      const mqttBindings = (doc.channels['sensors/temp'].bindings as any).mqtt;
      expect(mqttBindings.qos).toBe(1);
      expect(mqttBindings.retain).toBe(true);
    });
  });

  describe('JSON output', () => {
    it('should generate JSON string', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract = createContract({
        channel: 'test',
        operationType: OperationType.PUBLISH,
        protocol: { protocol: Protocol.AMQP, exchange: 'test' },
        validator: mockValidator,
      });

      builder.addContract(contract);
      const json = builder.toJSON();

      expect(typeof json).toBe('string');
      const parsed = JSON.parse(json);
      expect(parsed.asyncapi).toBe('2.6.0');
      expect(parsed.info.title).toBe('Test API');
    });

    it('should generate compact JSON when pretty is false', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const json = builder.toJSON(false);
      expect(json).not.toContain('\n');
    });
  });

  describe('message metadata', () => {
    it('should include contract description and tags', () => {
      const builder = createAsyncApiBuilder({
        title: 'Test API',
        version: '1.0.0',
      });

      const contract = createContract({
        channel: 'user.created',
        operationType: OperationType.PUBLISH,
        protocol: { protocol: Protocol.AMQP, exchange: 'events' },
        validator: mockValidator,
        description: 'User created event',
        summary: 'Emitted when a new user is created',
        tags: ['user', 'events'],
      });

      builder.addContract(contract);
      const doc = builder.build();

      const operation = doc.channels['user.created'].publish!;
      expect(operation.description).toBe('User created event');
      expect(operation.summary).toBe('Emitted when a new user is created');
      expect(operation.tags).toHaveLength(2);
      expect(operation.tags![0].name).toBe('user');
    });
  });
});
