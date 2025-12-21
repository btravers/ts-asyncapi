import { BaseValidator, ValidationResult, ValidationError } from '../core/validator';

/**
 * Yup validator adapter
 * Requires yup to be installed as a peer dependency
 */
export class YupValidator<T = unknown> extends BaseValidator<unknown> {
  constructor(schema: unknown) {
    super(schema);
  }

  validate(data: unknown): ValidationResult {
    try {
      const yupSchema = this.schema as any;
      const validatedData = yupSchema.validateSync(data, { abortEarly: false });

      return {
        success: true,
        data: validatedData,
      };
    } catch (error: any) {
      if (error.inner && Array.isArray(error.inner)) {
        const errors: ValidationError[] = error.inner.map((err: any) => ({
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
    const yupSchema = this.schema as any;
    return yupSchema.validateSync(data) as T;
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
  return new YupValidator<T>(schema);
}
