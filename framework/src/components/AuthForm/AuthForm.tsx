import { useCallback, type FormEvent } from 'react';
import { useAuthStore } from '@/store/authStore';
import { validateEmail, validatePassword, VALID_CREDENTIALS } from '@/utils/validations';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { SocialLogin } from '@/components/SocialLogin/SocialLogin';
import { Confetti } from '@/components/Confetti/Confetti';
import styles from './AuthForm.module.css';

export const AuthForm = () => {
  const {
    email, password, rememberMe, isLoading, errors, statusMessage, showConfetti,
    setEmail, setPassword, setRememberMe, setErrors, clearError,
    setStatusMessage, setLoading, setShowConfetti,
  } = useAuthStore();

  const handleSubmit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      const newErrors: Record<string, string> = {};

      if (!email) newErrors.email = 'Email обязателен для заполнения';
      else if (!validateEmail(email)) newErrors.email = 'Введите корректный Email';

      if (!password) newErrors.password = 'Пароль обязателен для заполнения';
      else if (!validatePassword(password))
        newErrors.password = '>=8 символов, 1 заглавная, 1 цифра';

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setStatusMessage({ type: 'error', text: 'Пожалуйста, исправьте ошибки в форме' });
        return;
      }

      setLoading(true);

      // Имитация запроса к серверу
      setTimeout(() => {
        if (
          email === VALID_CREDENTIALS.email &&
          password === VALID_CREDENTIALS.password
        ) {
          setStatusMessage({ type: 'success', text: 'Это победа! Добро пожаловать.' });
          setShowConfetti(true);
        } else {
          setStatusMessage({ type: 'error', text: 'Неверный email или пароль :(' });
          setErrors({ general: 'Неверный email или пароль' });
        }
        setLoading(false);
      }, 1500);
    },
    [email, password, setErrors, setStatusMessage, setLoading, setShowConfetti]
  );

  const handleSocialClick = (provider: string) => {
    setStatusMessage({
      type: 'success',
      text: `Вход через ${provider} (демо)`,
    });
  };

  const handleConfettiComplete = useCallback(() => setShowConfetti(false), [setShowConfetti]);

  return (
    <section className={styles.section} aria-labelledby="auth-heading">
      <div className={styles.container}>
        <h2 id="auth-heading" className={styles.title}>
          Вход в аккаунт
        </h2>

        <SocialLogin onProviderClick={handleSocialClick} />

        <div className={styles.divider}>
          <span>или</span>
        </div>

        <form id="login-form" className={styles.form} onSubmit={handleSubmit} noValidate>
          <Input
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) clearError('email');
            }}
            error={errors.email}
            placeholder="name@example.com"
            autoComplete="username"
            required
          />

          <Input
            id="password"
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) clearError('password');
            }}
            error={errors.password}
            placeholder=">=8 символов, 1 заглавная и 1 циферка"
            autoComplete="current-password"
            required
          />

          <div className={styles.checkboxGroup}>
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={styles.checkbox}
            />
            <label htmlFor="remember" className={styles.checkboxLabel}>
              Запомни меня
            </label>
          </div>

          <Button type="submit" loading={isLoading}>
            Войти
          </Button>

          {statusMessage && (
            <div
              className={`${styles.status} ${styles[statusMessage.type]}`}
              role="status"
              aria-live="polite"
            >
              {statusMessage.text}
            </div>
          )}
        </form>
      </div>

      <Confetti active={showConfetti} onComplete={handleConfettiComplete} />
    </section>
  );
};