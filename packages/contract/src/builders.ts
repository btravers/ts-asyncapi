import type { StandardSchemaV1 } from "@standard-schema/spec";
import type {
  Channel,
  Message,
  Operation,
  Server,
  Contract,
  Parameter,
  ServerVariable,
} from "./types.js";

/**
 * Define an AsyncAPI contract
 *
 * @example
 * ```typescript
 * const contract = defineContract({
 *   channels: { ... },
 *   operations: { ... },
 *   servers: { ... }
 * });
 * ```
 */
export function defineContract<TContract extends Contract>(contract: TContract): TContract {
  return contract;
}

/**
 * Define an AsyncAPI channel
 *
 * @example
 * ```typescript
 * const orderChannel = defineChannel({
 *   address: 'orders/{orderId}',
 *   description: 'Order events channel',
 *   parameters: {
 *     orderId: { description: 'Order identifier' }
 *   }
 * });
 * ```
 */
export function defineChannel<TChannel extends Channel>(channel: TChannel): TChannel {
  return channel;
}

/**
 * Define an AsyncAPI message with schema validation
 *
 * @example
 * ```typescript
 * import { z } from 'zod';
 *
 * const orderCreatedMessage = defineMessage({
 *   payload: z.object({
 *     orderId: z.string(),
 *     amount: z.number()
 *   }),
 *   contentType: 'application/json',
 *   summary: 'Order created event'
 * });
 * ```
 */
export function defineMessage<TSchema extends StandardSchemaV1>(
  message: Message<TSchema>,
): Message<TSchema> {
  return message;
}

/**
 * Define an AsyncAPI operation (send or receive)
 *
 * @example
 * ```typescript
 * const publishOrder = defineOperation({
 *   action: 'send',
 *   channel: 'orders',
 *   messages: [orderCreatedMessage],
 *   summary: 'Publish order created event'
 * });
 * ```
 */
export function defineOperation<TMessage extends Message>(
  operation: Operation<TMessage>,
): Operation<TMessage> {
  return operation;
}

/**
 * Define an AsyncAPI server
 *
 * @example
 * ```typescript
 * const productionServer = defineServer({
 *   host: 'rabbitmq.example.com',
 *   protocol: 'amqp',
 *   protocolVersion: '0.9.1',
 *   description: 'Production RabbitMQ server'
 * });
 * ```
 */
export function defineServer<TServer extends Server>(server: TServer): TServer {
  return server;
}

/**
 * Define a channel parameter
 *
 * @example
 * ```typescript
 * const orderIdParam = defineParameter({
 *   description: 'Unique order identifier',
 *   enum: ['order-123', 'order-456']
 * });
 * ```
 */
export function defineParameter<TParameter extends Parameter>(parameter: TParameter): TParameter {
  return parameter;
}

/**
 * Define a server variable
 *
 * @example
 * ```typescript
 * const environmentVar = defineServerVariable({
 *   enum: ['dev', 'staging', 'prod'],
 *   default: 'dev',
 *   description: 'Environment name'
 * });
 * ```
 */
export function defineServerVariable<TVariable extends ServerVariable>(
  variable: TVariable,
): TVariable {
  return variable;
}
