import { Protocol, MqttConfig, OperationType } from '../core/types';
import { Validator } from '../core/validator';
import { createContract, Contract, ContractOptions } from '../core/contract';

/**
 * MQTT-specific contract options
 */
export interface MqttContractOptions<TValidator extends Validator = Validator>
  extends Omit<ContractOptions<TValidator>, 'protocol' | 'channel' | 'operationType'> {
  topic: string;
  qos?: 0 | 1 | 2;
  retain?: boolean;
}

/**
 * Create an MQTT publish contract
 */
export function mqttPublish<TPayload = unknown, TValidator extends Validator = Validator>(
  options: MqttContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: MqttConfig = {
    protocol: Protocol.MQTT,
    topic: options.topic,
    qos: options.qos,
    retain: options.retain,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.topic,
    operationType: OperationType.PUBLISH,
    protocol,
  });
}

/**
 * Create an MQTT subscribe contract
 */
export function mqttSubscribe<TPayload = unknown, TValidator extends Validator = Validator>(
  options: MqttContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  const protocol: MqttConfig = {
    protocol: Protocol.MQTT,
    topic: options.topic,
    qos: options.qos,
    retain: options.retain,
  };

  return createContract<TPayload, TValidator>({
    ...options,
    channel: options.topic,
    operationType: OperationType.SUBSCRIBE,
    protocol,
  });
}
