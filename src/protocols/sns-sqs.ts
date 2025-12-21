import { Protocol, SnsSqsConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * SNS/SQS-specific contract options
 */
export interface SnsSqsContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'operationType'> {
  topicArn?: string;
  queueUrl?: string;
  queueArn?: string;
}

/**
 * Create an SNS publish contract
 */
export function snsPublish<TPayload = unknown, TValidator extends Validator = Validator>(
  options: SnsSqsContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: SnsSqsConfig = {
    protocol: Protocol.SNS_SQS,
    topicArn: options.topicArn,
    queueUrl: options.queueUrl,
    queueArn: options.queueArn,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}

/**
 * Create an SQS subscribe contract
 */
export function sqsSubscribe<TPayload = unknown, TValidator extends Validator = Validator>(
  options: SnsSqsContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: SnsSqsConfig = {
    protocol: Protocol.SNS_SQS,
    topicArn: options.topicArn,
    queueUrl: options.queueUrl,
    queueArn: options.queueArn,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    operationType: OperationType.SUBSCRIBE,
    protocol,
  });
}
