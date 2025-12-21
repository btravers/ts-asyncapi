import { MessageMetadata, AnyProtocolConfig, OperationType } from './types';
import { Validator } from './validator';

/**
 * Message contract definition
 */
export interface MessageContract<TPayload = unknown, TValidator = Validator> {
  /**
   * Message metadata
   */
  metadata: MessageMetadata;

  /**
   * Protocol configuration
   */
  protocol: AnyProtocolConfig;

  /**
   * Payload validator
   */
  validator: TValidator;

  /**
   * Validate a message payload
   */
  validate(payload: unknown): boolean;

  /**
   * Parse and validate a message payload
   */
  parse(payload: unknown): TPayload;
}

/**
 * Contract builder options
 */
export interface ContractOptions<TValidator = Validator> {
  channel: string;
  operationType: OperationType;
  protocol: AnyProtocolConfig;
  validator: TValidator;
  description?: string;
  summary?: string;
  tags?: string[];
}

/**
 * Base implementation of MessageContract
 */
export class Contract<TPayload = unknown, TValidator extends Validator = Validator>
  implements MessageContract<TPayload, TValidator>
{
  public readonly metadata: MessageMetadata;
  public readonly protocol: AnyProtocolConfig;
  public readonly validator: TValidator;

  constructor(options: ContractOptions<TValidator>) {
    this.metadata = {
      operationType: options.operationType,
      channel: options.channel,
      description: options.description,
      summary: options.summary,
      tags: options.tags,
    };
    this.protocol = options.protocol;
    this.validator = options.validator;
  }

  validate(payload: unknown): boolean {
    const result = this.validator.validate(payload);
    return result.success;
  }

  parse(payload: unknown): TPayload {
    return this.validator.parse(payload) as TPayload;
  }
}

/**
 * Create a message contract
 */
export function createContract<TPayload = unknown, TValidator extends Validator = Validator>(
  options: ContractOptions<TValidator>,
): Contract<TPayload, TValidator> {
  return new Contract<TPayload, TValidator>(options);
}
