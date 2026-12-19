import { describe, it, expect } from 'vitest';

// Импортируем функции из нашего main.ts
// Примечание: в реальном проекте лучше вынести чистые функции в отдельный файл utils.ts
// Но для сквозного проекта оставим здесь заглушку или скопируем логику

function validateEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePassword(password: string): boolean {
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
}

describe('Validation Logic', () => {
    it('should validate correct email', () => {
        expect(validateEmail('admin@test.com')).toBe(true);
    });

    it('should reject invalid email', () => {
        expect(validateEmail('invalid-email')).toBe(false);
    });

    it('should validate strong password', () => {
        expect(validatePassword('Password123!')).toBe(true);
    });

    it('should reject weak password', () => {
        expect(validatePassword('12345')).toBe(false);
    });
});