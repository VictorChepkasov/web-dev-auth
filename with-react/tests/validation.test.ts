import { describe, it, expect } from 'vitest';
import { validateEmail, validatePassword } from '../src/utils/validations';

describe('Validation utils', () => {
  it('validates correct email', () => {
    expect(validateEmail('admin@test.com')).toBe(true);
  });
  it('rejects invalid email', () => {
    expect(validateEmail('not-an-email')).toBe(false);
  });
  it('validates strong password', () => {
    expect(validatePassword('Password123!')).toBe(true);
  });
  it('rejects weak password', () => {
    expect(validatePassword('12345')).toBe(false);
  });
});