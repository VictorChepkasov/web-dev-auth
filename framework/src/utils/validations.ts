import { Credentials } from '../types/types'

export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password: string): boolean => {
  const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
};

export const VALID_CREDENTIALS: Credentials = {
  email: 'admin@test.com',
  password: 'Password123!',
};