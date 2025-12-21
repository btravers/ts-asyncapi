import { BaseValidator, ValidationResult, ValidationError } from '../core/validator';

/**
 * Joi schema interface
 */
interface JoiSchema {
  validate(data: unknown, options?: { abortEarly: boolean }): {
    error?: { details: Array<{ path: Array<string | number>; message: string; type: string }> };
    value: unknown;
  };
  describe?(): object;
}

/**
 * Joi validator adapter
 * Requires joi to be installed as a peer dependency
 */
export class JoiValidator<T = unknown> extends BaseValidator<JoiSchema> {
  constructor(schema: JoiSchema) {
    super(schema);
  }

  validate(data: unknown): ValidationResult {
    try {
      const result = this.schema.validate(data, { abortEarly: false });

      if (result.error) {
        const errors: ValidationError[] = result.error.details.map((detail) => ({
          path: detail.path,
          message: detail.message,
          code: detail.type,
        }));

        return {
          success: false,
          errors,
        };
      }

      return {
        success: true,
        data: result.value,
      };
    } catch (error) {
      return {
        success: false,
        errors: [
          {
            path: [],
            message: error instanceof Error ? error.message : 'Unknown validation error',
          },
        ],
      };
    }
  }

  parse(data: unknown): T {
    const result = this.schema.validate(data);

    if (result.error) {
      throw result.error;
    }

    return result.value as T;
  }

  toJsonSchema(): object {
    // Joi has some support for JSON Schema via describe()
    if (typeof this.schema.describe === 'function') {
      return this.schema.describe();
    }

    throw new Error('Unable to convert Joi schema to JSON Schema');
  }
}

/**
 * Create a Joi validator
 */
export function joiValidator<T = unknown>(schema: unknown): JoiValidator<T> {
  return new JoiValidator<T>(schema as JoiSchema);
}
