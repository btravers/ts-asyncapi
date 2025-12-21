/**
 * Validator interface for message schema validation
 */
export interface Validator<TSchema = unknown> {
  /**
   * The validation schema
   */
  schema: TSchema;

  /**
   * Validate data against the schema
   */
  validate(data: unknown): ValidationResult;

  /**
   * Parse and validate data, throwing on error
   */
  parse(data: unknown): unknown;

  /**
   * Get JSON Schema representation if available
   */
  toJsonSchema?(): object;
}

/**
 * Validation result
 */
export interface ValidationResult {
  success: boolean;
  data?: unknown;
  errors?: ValidationError[];
}

/**
 * Validation error
 */
export interface ValidationError {
  path: (string | number)[];
  message: string;
  code?: string;
}

/**
 * Base class for validator implementations
 */
export abstract class BaseValidator<TSchema = unknown> implements Validator<TSchema> {
  constructor(public schema: TSchema) {}

  abstract validate(data: unknown): ValidationResult;
  abstract parse(data: unknown): unknown;
  
  toJsonSchema?(): object {
    throw new Error('JSON Schema conversion not implemented for this validator');
  }
}
