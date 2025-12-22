import type { StandardSchemaV1 } from "@standard-schema/spec";

/**
 * AsyncAPI channel definition
 */
export interface Channel {
  address: string;
  messages?: Record<string, Message>;
  description?: string;
  parameters?: Record<string, Parameter>;
}

/**
 * AsyncAPI message definition with schema validation
 */
export interface Message<TSchema extends StandardSchemaV1 = StandardSchemaV1> {
  payload: TSchema;
  headers?: StandardSchemaV1;
  contentType?: string;
  name?: string;
  title?: string;
  summary?: string;
  description?: string;
}

/**
 * AsyncAPI operation (publish or subscribe)
 */
export interface Operation<TMessage extends Message = Message> {
  action: "send" | "receive";
  channel: string;
  messages: TMessage[];
  summary?: string;
  description?: string;
}

/**
 * AsyncAPI server definition
 */
export interface Server {
  host: string;
  protocol: string;
  protocolVersion?: string;
  pathname?: string;
  description?: string;
  variables?: Record<string, ServerVariable>;
}

/**
 * Server variable definition
 */
export interface ServerVariable {
  enum?: string[];
  default?: string;
  description?: string;
}

/**
 * Channel parameter definition
 */
export interface Parameter {
  description?: string;
  enum?: string[];
  default?: string;
}

/**
 * Complete AsyncAPI contract
 */
export interface Contract {
  channels: Record<string, Channel>;
  operations: Record<string, Operation>;
  servers?: Record<string, Server>;
}

/**
 * Extract the inferred TypeScript type from a Standard Schema
 */
export type InferSchemaType<TSchema extends StandardSchemaV1> =
  TSchema extends StandardSchemaV1<infer TIn, unknown> ? TIn : never;

/**
 * Extract message payload type
 */
export type InferMessagePayload<TMessage extends Message> =
  TMessage extends Message<infer TSchema> ? InferSchemaType<TSchema> : never;

/**
 * Extract operation message type
 */
export type InferOperationMessage<TOperation extends Operation> =
  TOperation extends Operation<infer TMessage> ? InferMessagePayload<TMessage> : never;
