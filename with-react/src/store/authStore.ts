import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { ValidationErrors } from '@/types/types.ts';

interface AuthState {
  // Состояние формы
  email: string;
  password: string;
  rememberMe: boolean;
  isLoading: boolean;
  errors: ValidationErrors;
  statusMessage: { type: 'success' | 'error'; text: string } | null;
  showConfetti: boolean;

  // Actions
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setRememberMe: (value: boolean) => void;
  setErrors: (errors: ValidationErrors) => void;
  clearError: (field: keyof ValidationErrors) => void;
  setStatusMessage: (msg: AuthState['statusMessage']) => void;
  setLoading: (value: boolean) => void;
  setShowConfetti: (value: boolean) => void;
  reset: () => void;
}

const initialState = {
  email: '',
  password: '',
  rememberMe: false,
  isLoading: false,
  errors: {} as ValidationErrors,
  statusMessage: null as AuthState['statusMessage'],
  showConfetti: false,
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...initialState,
      setEmail: (email) => set({ email }),
      setPassword: (password) => set({ password }),
      setRememberMe: (rememberMe) => set({ rememberMe }),
      setErrors: (errors) => set({ errors }),
      clearError: (field) =>
        set((state) => ({
          errors: { ...state.errors, [field]: undefined },
        })),
      setStatusMessage: (statusMessage) => set({ statusMessage }),
      setLoading: (isLoading) => set({ isLoading }),
      setShowConfetti: (showConfetti) => set({ showConfetti }),
      reset: () => set(initialState),
    }),
    {
      name: 'auth-storage',
      // Сохраняем ТОЛЬКО email и rememberMe (пароль — никогда!)
      partialize: (state) => ({
        email: state.rememberMe ? state.email : '',
        rememberMe: state.rememberMe,
      }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);