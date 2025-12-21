import { BaseValidator, ValidationResult, ValidationError } from '../core/validator';

/**
 * Zod schema interface
 */
interface ZodSchema {
  safeParse(data: unknown): { success: true; data: unknown } | { success: false; error: { errors: Array<{ path: Array<string | number>; message: string; code: string }> } };
  parse(data: unknown): unknown;
}

/**
 * Zod validator adapter
 * Requires zod to be installed as a peer dependency
 */
export class ZodValidator<T = unknown> extends BaseValidator<ZodSchema> {
  constructor(schema: ZodSchema) {
    super(schema);
  }

  validate(data: unknown): ValidationResult {
    try {
      const result = this.schema.safeParse(data);

      if (result.success) {
        return {
          success: true,
          data: result.data,
        };
      } else {
        const errors: ValidationError[] = result.error.errors.map((err) => ({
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
    return this.schema.parse(data) as T;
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
  return new ZodValidator<T>(schema as ZodSchema);
}
