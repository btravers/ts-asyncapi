import { Contract } from '../core/contract';
import { Protocol, OperationType } from '../core/types';
import {
  AsyncApiDocument,
  AsyncApiInfo,
  AsyncApiChannel,
  AsyncApiOperation,
  AsyncApiMessage,
  AsyncApiServer,
} from './types';

/**
 * AsyncAPI document builder options
 */
export interface AsyncApiBuilderOptions {
  title: string;
  version: string;
  description?: string;
  servers?: Record<string, AsyncApiServer>;
}

/**
 * AsyncAPI document builder
 */
export class AsyncApiBuilder {
  private contracts: Contract[] = [];
  private info: AsyncApiInfo;
  private servers: Record<string, AsyncApiServer>;

  constructor(options: AsyncApiBuilderOptions) {
    this.info = {
      title: options.title,
      version: options.version,
      description: options.description,
    };
    this.servers = options.servers || {};
  }

  /**
   * Add a contract to the AsyncAPI document
   */
  addContract(contract: Contract): this {
    this.contracts.push(contract);
    return this;
  }

  /**
   * Add multiple contracts to the AsyncAPI document
   */
  addContracts(contracts: Contract[]): this {
    this.contracts.push(...contracts);
    return this;
  }

  /**
   * Add a server to the AsyncAPI document
   */
  addServer(name: string, server: AsyncApiServer): this {
    this.servers[name] = server;
    return this;
  }

  /**
   * Build the AsyncAPI document
   */
  build(): AsyncApiDocument {
    const channels: Record<string, AsyncApiChannel> = {};

    for (const contract of this.contracts) {
      const channelName = contract.metadata.channel;
      const operation = this.createOperation(contract);

      if (!channels[channelName]) {
        channels[channelName] = {
          description: contract.metadata.description,
          bindings: this.createChannelBindings(contract),
        };
      }

      // Add operation to channel based on operation type
      if (contract.metadata.operationType === OperationType.PUBLISH) {
        channels[channelName].publish = operation;
      } else if (contract.metadata.operationType === OperationType.SUBSCRIBE) {
        channels[channelName].subscribe = operation;
      }
    }

    return {
      asyncapi: '2.6.0',
      info: this.info,
      servers: Object.keys(this.servers).length > 0 ? this.servers : undefined,
      channels,
    };
  }

  /**
   * Build and return as JSON string
   */
  toJSON(pretty = true): string {
    const doc = this.build();
    return JSON.stringify(doc, null, pretty ? 2 : 0);
  }

  /**
   * Create an operation from a contract
   */
  private createOperation(contract: Contract): AsyncApiOperation {
    const message: AsyncApiMessage = {
      name: contract.metadata.channel,
      summary: contract.metadata.summary,
      description: contract.metadata.description,
      contentType: 'application/json',
      payload: this.getPayloadSchema(contract),
      bindings: this.createMessageBindings(contract),
    };

    const operation: AsyncApiOperation = {
      summary: contract.metadata.summary,
      description: contract.metadata.description,
      tags: contract.metadata.tags?.map((tag) => ({ name: tag })),
      message,
      bindings: this.createOperationBindings(contract),
    };

    return operation;
  }

  /**
   * Get payload schema from validator
   */
  private getPayloadSchema(contract: Contract): object {
    if (contract.validator.toJsonSchema) {
      try {
        return contract.validator.toJsonSchema();
      } catch (error) {
        // If JSON Schema conversion fails, return a generic object schema
        // This is expected for validators that don't support JSON Schema conversion
        console.warn(
          `Failed to convert validator to JSON Schema for channel '${contract.metadata.channel}':`,
          error instanceof Error ? error.message : 'Unknown error',
        );
        return { type: 'object' };
      }
    }
    return { type: 'object' };
  }

  /**
   * Create protocol-specific channel bindings
   */
  private createChannelBindings(contract: Contract): Record<string, unknown> | undefined {
    const protocol = contract.protocol.protocol;

    switch (protocol) {
      case Protocol.AMQP: {
        const { exchange, exchangeType, queue } = contract.protocol as any;
        return {
          amqp: {
            is: queue ? 'queue' : 'routingKey',
            exchange: exchange
              ? {
                  name: exchange,
                  type: exchangeType || 'topic',
                  durable: true,
                  autoDelete: false,
                }
              : undefined,
            queue: queue
              ? {
                  name: queue,
                  durable: true,
                  autoDelete: false,
                }
              : undefined,
          },
        };
      }
      case Protocol.KAFKA: {
        const { partitionKey } = contract.protocol as any;
        return {
          kafka: {
            partitionKey: partitionKey,
          },
        };
      }
      case Protocol.MQTT: {
        const { qos, retain } = contract.protocol as any;
        return {
          mqtt: {
            qos: qos ?? 0,
            retain: retain ?? false,
          },
        };
      }
      default:
        return undefined;
    }
  }

  /**
   * Create protocol-specific operation bindings
   */
  private createOperationBindings(contract: Contract): Record<string, unknown> | undefined {
    const protocol = contract.protocol.protocol;

    switch (protocol) {
      case Protocol.AMQP: {
        const { routingKey } = contract.protocol as any;
        return routingKey
          ? {
              amqp: {
                cc: [routingKey],
              },
            }
          : undefined;
      }
      case Protocol.KAFKA: {
        const { groupId } = contract.protocol as any;
        return groupId
          ? {
              kafka: {
                groupId: { type: 'string', enum: [groupId] },
              },
            }
          : undefined;
      }
      default:
        return undefined;
    }
  }

  /**
   * Create protocol-specific message bindings
   */
  private createMessageBindings(contract: Contract): Record<string, unknown> | undefined {
    const protocol = contract.protocol.protocol;

    switch (protocol) {
      case Protocol.AMQP:
        return {
          amqp: {
            contentEncoding: 'utf-8',
            messageType: contract.metadata.channel,
          },
        };
      case Protocol.HTTP_CALLBACK: {
        const { method, headers } = contract.protocol as any;
        return {
          http: {
            method: method || 'POST',
            headers: headers || {},
          },
        };
      }
      default:
        return undefined;
    }
  }
}

/**
 * Create an AsyncAPI document builder
 */
export function createAsyncApiBuilder(options: AsyncApiBuilderOptions): AsyncApiBuilder {
  return new AsyncApiBuilder(options);
}
