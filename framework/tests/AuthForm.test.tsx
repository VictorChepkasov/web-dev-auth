import { describe, it, expect, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthForm } from '@/components/AuthForm/AuthForm';
import { useAuthStore } from '@/store/authStore';

describe('AuthForm', () => {
  beforeEach(() => {
    useAuthStore.setState({
      email: '',
      password: '',
      rememberMe: false,
      isLoading: false,
      errors: {},
      statusMessage: null,
      showConfetti: false,
    });
  });

  it('renders all form elements', () => {
    render(<AuthForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/пароль/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/запомни/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText(/email обязателен/i)).toBeInTheDocument();
    expect(await screen.findByText(/пароль обязателен/i)).toBeInTheDocument();
  });

  it('shows error for invalid email format', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);
    await user.type(screen.getByLabelText(/email/i), 'invalid');
    await user.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText(/корректный email/i)).toBeInTheDocument();
  });

  it('successfully logs in with correct credentials', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);
    await user.type(screen.getByLabelText(/email/i), 'admin@test.com');
    await user.type(screen.getByLabelText(/пароль/i), 'Password123!');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(
      () => {
        expect(screen.getByText('Это победа! Добро пожаловать.')).toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });

  it('shows error for wrong credentials', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);
    await user.type(screen.getByLabelText(/email/i), 'wrong@test.com');
    await user.type(screen.getByLabelText(/пароль/i), 'Password123!');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(
      () => {
        expect(screen.getByText(/Неверный email или пароль :\(/i)).toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });
});