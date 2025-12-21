import { Protocol, AmqpConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * AMQP-specific contract options
 */
export interface AmqpContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'operationType'> {
  exchange?: string;
  routingKey?: string;
  queue?: string;
  exchangeType?: 'topic' | 'direct' | 'fanout' | 'headers';
}

/**
 * Create an AMQP publish contract
 */
export function amqpPublish<TPayload = unknown, TValidator extends Validator = Validator>(
  options: AmqpContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: AmqpConfig = {
    protocol: Protocol.AMQP,
    exchange: options.exchange,
    routingKey: options.routingKey,
    queue: options.queue,
    exchangeType: options.exchangeType,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}

/**
 * Create an AMQP subscribe contract
 */
export function amqpSubscribe<TPayload = unknown, TValidator extends Validator = Validator>(
  options: AmqpContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: AmqpConfig = {
    protocol: Protocol.AMQP,
    exchange: options.exchange,
    routingKey: options.routingKey,
    queue: options.queue,
    exchangeType: options.exchangeType,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    operationType: OperationType.SUBSCRIBE,
    protocol,
  });
}
