import { BaseValidator, ValidationResult, ValidationError } from '../core/validator';

/**
 * Joi validator adapter
 * Requires joi to be installed as a peer dependency
 */
export class JoiValidator<T = unknown> extends BaseValidator<unknown> {
  constructor(schema: unknown) {
    super(schema);
  }

  validate(data: unknown): ValidationResult {
    try {
      const joiSchema = this.schema as any;
      const result = joiSchema.validate(data, { abortEarly: false });

      if (result.error) {
        const errors: ValidationError[] = result.error.details.map((detail: any) => ({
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
    const joiSchema = this.schema as any;
    const result = joiSchema.validate(data);

    if (result.error) {
      throw result.error;
    }

    return result.value as T;
  }

  toJsonSchema(): object {
    const joiSchema = this.schema as any;
    
    // Joi has some support for JSON Schema via describe()
    if (typeof joiSchema.describe === 'function') {
      return joiSchema.describe();
    }

    throw new Error('Unable to convert Joi schema to JSON Schema');
  }
}

/**
 * Create a Joi validator
 */
export function joiValidator<T = unknown>(schema: unknown): JoiValidator<T> {
  return new JoiValidator<T>(schema);
}
