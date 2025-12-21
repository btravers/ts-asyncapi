import { BaseValidator, ValidationResult, ValidationError } from '../core/validator';

/**
 * Zod validator adapter
 * Requires zod to be installed as a peer dependency
 */
export class ZodValidator<T = unknown> extends BaseValidator<unknown> {
  constructor(schema: unknown) {
    super(schema);
  }

  validate(data: unknown): ValidationResult {
    try {
      // Type assertion for Zod schema
      const zodSchema = this.schema as any;
      const result = zodSchema.safeParse(data);

      if (result.success) {
        return {
          success: true,
          data: result.data,
        };
      } else {
        const errors: ValidationError[] = result.error.errors.map((err: any) => ({
          path: err.path,
          message: err.message,
          code: err.code,
        }));

        return {
          success: false,
          errors,
        };
      }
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
    const zodSchema = this.schema as any;
    return zodSchema.parse(data) as T;
  }

  toJsonSchema(): object {
    // Note: Zod to JSON Schema conversion requires additional library
    // This is a placeholder for future implementation
    throw new Error('Zod to JSON Schema conversion requires zod-to-json-schema package');
  }
}

/**
 * Create a Zod validator
 */
export function zodValidator<T = unknown>(schema: unknown): ZodValidator<T> {
  return new ZodValidator<T>(schema);
}
