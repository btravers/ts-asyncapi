import { createContract, Contract } from './contract';
import { Protocol, OperationType } from './types';
import { BaseValidator, ValidationResult } from './validator';

class MockValidator extends BaseValidator<any> {
  validate(data: unknown): ValidationResult {
    if (typeof data === 'object' && data !== null) {
      return { success: true, data };
    }
    return {
      success: false,
      errors: [{ path: [], message: 'Invalid data' }],
    };
  }

  parse(data: unknown): unknown {
    const result = this.validate(data);
    if (!result.success) {
      throw new Error('Validation failed');
    }
    return result.data;
  }
}

describe('Contract', () => {
  const mockValidator = new MockValidator({});

  describe('createContract', () => {
    it('should create a contract with all metadata', () => {
      const contract = createContract({
        channel: 'test.channel',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.AMQP,
          exchange: 'test-exchange',
          routingKey: 'test.key',
        },
        validator: mockValidator,
        description: 'Test contract',
        summary: 'A test contract',
        tags: ['test', 'example'],
      });

      expect(contract).toBeInstanceOf(Contract);
      expect(contract.metadata.channel).toBe('test.channel');
      expect(contract.metadata.operationType).toBe(OperationType.PUBLISH);
      expect(contract.metadata.description).toBe('Test contract');
      expect(contract.metadata.summary).toBe('A test contract');
      expect(contract.metadata.tags).toEqual(['test', 'example']);
    });

    it('should create a contract without optional fields', () => {
      const contract = createContract({
        channel: 'test.channel',
        operationType: OperationType.SUBSCRIBE,
        protocol: {
          protocol: Protocol.KAFKA,
          topic: 'test-topic',
        },
        validator: mockValidator,
      });

      expect(contract.metadata.description).toBeUndefined();
      expect(contract.metadata.summary).toBeUndefined();
      expect(contract.metadata.tags).toBeUndefined();
    });
  });

  describe('Contract validation', () => {
    let contract: Contract;

    beforeEach(() => {
      contract = createContract({
        channel: 'test.channel',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.AMQP,
          exchange: 'test',
        },
        validator: mockValidator,
      });
    });

    it('should validate correct payload', () => {
      const isValid = contract.validate({ data: 'test' });
      expect(isValid).toBe(true);
    });

    it('should fail validation for incorrect payload', () => {
      const isValid = contract.validate('invalid');
      expect(isValid).toBe(false);
    });

    it('should parse correct payload', () => {
      const data = contract.parse({ data: 'test' });
      expect(data).toEqual({ data: 'test' });
    });

    it('should throw on parsing incorrect payload', () => {
      expect(() => {
        contract.parse('invalid');
      }).toThrow('Validation failed');
    });
  });

  describe('Protocol configurations', () => {
    it('should support AMQP protocol', () => {
      const contract = createContract({
        channel: 'test',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.AMQP,
          exchange: 'test-exchange',
          routingKey: 'test.key',
          exchangeType: 'topic',
        },
        validator: mockValidator,
      });

      expect(contract.protocol.protocol).toBe(Protocol.AMQP);
    });

    it('should support Kafka protocol', () => {
      const contract = createContract({
        channel: 'test-topic',
        operationType: OperationType.PUBLISH,
        protocol: {
          protocol: Protocol.KAFKA,
          topic: 'test-topic',
          partitionKey: 'userId',
        },
        validator: mockValidator,
      });

      expect(contract.protocol.protocol).toBe(Protocol.KAFKA);
    });

    it('should support MQTT protocol', () => {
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

      expect(contract.protocol.protocol).toBe(Protocol.MQTT);
    });
  });
});
