import { BaseValidator, ValidationResult } from './validator';

/**
 * Simple mock validator for testing
 */
class MockValidator extends BaseValidator<{ required: boolean }> {
  validate(data: unknown): ValidationResult {
    if (typeof data === 'object' && data !== null) {
      return {
        success: true,
        data,
      };
    }
    return {
      success: false,
      errors: [{ path: [], message: 'Invalid data' }],
    };
  }

  parse(data: unknown): unknown {
    const result = this.validate(data);
    if (result.success) {
      return result.data;
    }
    throw new Error('Validation failed');
  }

  toJsonSchema(): object {
    throw new Error('JSON Schema conversion not implemented for this validator');
  }
}

describe('BaseValidator', () => {
  it('should validate data correctly', () => {
    const validator = new MockValidator({ required: true });
    const result = validator.validate({ name: 'test' });

    expect(result.success).toBe(true);
    expect(result.data).toEqual({ name: 'test' });
  });

  it('should fail validation for invalid data', () => {
    const validator = new MockValidator({ required: true });
    const result = validator.validate('invalid');

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors![0].message).toBe('Invalid data');
  });

  it('should parse valid data', () => {
    const validator = new MockValidator({ required: true });
    const data = validator.parse({ name: 'test' });

    expect(data).toEqual({ name: 'test' });
  });

  it('should throw on parsing invalid data', () => {
    const validator = new MockValidator({ required: true });

    expect(() => {
      validator.parse('invalid');
    }).toThrow('Validation failed');
  });

  it('should throw error for toJsonSchema by default', () => {
    const validator = new MockValidator({ required: true });

    expect(() => {
      validator.toJsonSchema();
    }).toThrow('JSON Schema conversion not implemented for this validator');
  });
});
