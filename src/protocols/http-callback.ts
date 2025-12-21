import { Protocol, HttpCallbackConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * HTTP Callback-specific contract options
 */
export interface HttpCallbackContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'channel' | 'operationType'> {
  url: string;
  method?: 'POST' | 'PUT' | 'PATCH';
  headers?: Record<string, string>;
}

/**
 * Create an HTTP callback contract
 */
export function httpCallback<TPayload = unknown, TValidator extends Validator = Validator>(
  options: HttpCallbackContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: HttpCallbackConfig = {
    protocol: Protocol.HTTP_CALLBACK,
    url: options.url,
    method: options.method || 'POST',
    headers: options.headers,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.url,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}
