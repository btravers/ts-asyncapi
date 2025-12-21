import { BaseValidator, ValidationResult, ValidationError } from '../core/validator';

/**
 * Yup schema interface
 */
interface YupSchema {
  validateSync(data: unknown, options?: { abortEarly: boolean }): unknown;
}

/**
 * Yup validator adapter
 * Requires yup to be installed as a peer dependency
 */
export class YupValidator<T = unknown> extends BaseValidator<YupSchema> {
  constructor(schema: YupSchema) {
    super(schema);
  }

  validate(data: unknown): ValidationResult {
    try {
      const validatedData = this.schema.validateSync(data, { abortEarly: false });

      return {
        success: true,
        data: validatedData,
      };
    } catch (error: unknown) {
      const yupError = error as { inner?: Array<{ path?: string; message: string }> };
      if (yupError.inner && Array.isArray(yupError.inner)) {
        const errors: ValidationError[] = yupError.inner.map((err) => ({
          path: err.path ? err.path.split('.') : [],
          message: err.message,
        }));

        return {
          success: false,
          errors,
        };
      }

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
    return this.schema.validateSync(data) as T;
  }

  toJsonSchema(): object {
    // Note: Yup doesn't have native JSON Schema export
    throw new Error('Yup to JSON Schema conversion not natively supported');
  }
}

/**
 * Create a Yup validator
 */
export function yupValidator<T = unknown>(schema: unknown): YupValidator<T> {
  return new YupValidator<T>(schema as YupSchema);
}
