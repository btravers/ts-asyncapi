/**
 * Core types for the ts-asyncapi contract system
 */

/**
 * Supported messaging protocols
 */
export enum Protocol {
  AMQP = 'amqp',
  KAFKA = 'kafka',
  SNS_SQS = 'sns-sqs',
  REDIS = 'redis',
  BULLMQ = 'bullmq',
  MQTT = 'mqtt',
  HTTP_CALLBACK = 'http-callback',
}

/**
 * Message operation type
 */
export enum OperationType {
  PUBLISH = 'publish',
  SUBSCRIBE = 'subscribe',
  REQUEST = 'request',
  REPLY = 'reply',
}

/**
 * Base message metadata
 */
export interface MessageMetadata {
  operationType: OperationType;
  channel: string;
  description?: string;
  tags?: string[];
  summary?: string;
}

/**
 * Protocol-specific configuration
 */
export interface ProtocolConfig {
  protocol: Protocol;
  [key: string]: unknown;
}

/**
 * AMQP-specific configuration
 */
export interface AmqpConfig extends ProtocolConfig {
  protocol: Protocol.AMQP;
  exchange?: string;
  routingKey?: string;
  queue?: string;
  exchangeType?: 'topic' | 'direct' | 'fanout' | 'headers';
}

/**
 * Kafka-specific configuration
 */
export interface KafkaConfig extends ProtocolConfig {
  protocol: Protocol.KAFKA;
  topic: string;
  partitionKey?: string;
  groupId?: string;
}

/**
 * SNS/SQS-specific configuration
 */
export interface SnsSqsConfig extends ProtocolConfig {
  protocol: Protocol.SNS_SQS;
  topicArn?: string;
  queueUrl?: string;
  queueArn?: string;
}

/**
 * Redis-specific configuration
 */
export interface RedisConfig extends ProtocolConfig {
  protocol: Protocol.REDIS;
  channel: string;
  pattern?: string;
}

/**
 * BullMQ-specific configuration
 */
export interface BullMqConfig extends ProtocolConfig {
  protocol: Protocol.BULLMQ;
  queueName: string;
  jobName?: string;
}

/**
 * MQTT-specific configuration
 */
export interface MqttConfig extends ProtocolConfig {
  protocol: Protocol.MQTT;
  topic: string;
  qos?: 0 | 1 | 2;
  retain?: boolean;
}

/**
 * HTTP Callback-specific configuration
 */
export interface HttpCallbackConfig extends ProtocolConfig {
  protocol: Protocol.HTTP_CALLBACK;
  url: string;
  method: 'POST' | 'PUT' | 'PATCH';
  headers?: Record<string, string>;
}

/**
 * Union type for all protocol configs
 */
export type AnyProtocolConfig =
  | AmqpConfig
  | KafkaConfig
  | SnsSqsConfig
  | RedisConfig
  | BullMqConfig
  | MqttConfig
  | HttpCallbackConfig;
