import { Protocol, KafkaConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * Kafka-specific contract options
 */
export interface KafkaContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'channel' | 'operationType'> {
  topic: string;
  partitionKey?: string;
  groupId?: string;
}

/**
 * Create a Kafka publish contract
 */
export function kafkaPublish<TPayload = unknown, TValidator extends Validator = Validator>(
  options: KafkaContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: KafkaConfig = {
    protocol: Protocol.KAFKA,
    topic: options.topic,
    partitionKey: options.partitionKey,
    groupId: options.groupId,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.topic,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}

/**
 * Create a Kafka subscribe contract
 */
export function kafkaSubscribe<TPayload = unknown, TValidator extends Validator = Validator>(
  options: KafkaContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: KafkaConfig = {
    protocol: Protocol.KAFKA,
    topic: options.topic,
    partitionKey: options.partitionKey,
    groupId: options.groupId,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.topic,
    operationType: OperationType.SUBSCRIBE,
    protocol,
  });
}
