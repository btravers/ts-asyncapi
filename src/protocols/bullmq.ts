import { Protocol, BullMqConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * BullMQ-specific contract options
 */
export interface BullMqContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'channel' | 'operationType'> {
  queueName: string;
  jobName?: string;
}

/**
 * Create a BullMQ job publish contract
 */
export function bullmqPublish<TPayload = unknown, TValidator extends Validator = Validator>(
  options: BullMqContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: BullMqConfig = {
    protocol: Protocol.BULLMQ,
    queueName: options.queueName,
    jobName: options.jobName,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.queueName,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}

/**
 * Create a BullMQ job subscribe contract
 */
export function bullmqSubscribe<TPayload = unknown, TValidator extends Validator = Validator>(
  options: BullMqContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: BullMqConfig = {
    protocol: Protocol.BULLMQ,
    queueName: options.queueName,
    jobName: options.jobName,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.queueName,
    operationType: OperationType.SUBSCRIBE,
    protocol,
  });
}
