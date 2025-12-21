import { Protocol, RedisConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * Redis-specific contract options
 * Note: 'channel' property is inherited from base ContractOptions
 */
export interface RedisContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'operationType'> {
  pattern?: string;
}

/**
 * Create a Redis publish contract
 */
export function redisPublish<TPayload = unknown, TValidator extends Validator = Validator>(
  options: RedisContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: RedisConfig = {
    protocol: Protocol.REDIS,
    channel: options.channel,
    pattern: options.pattern,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}

/**
 * Create a Redis subscribe contract
 */
export function redisSubscribe<TPayload = unknown, TValidator extends Validator = Validator>(
  options: RedisContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: RedisConfig = {
    protocol: Protocol.REDIS,
    channel: options.channel,
    pattern: options.pattern,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    operationType: OperationType.SUBSCRIBE,
    protocol,
  });
}
