import { Button } from '../Button/Button';
import type { SocialProvider } from '@/types/types';
import styles from './SocialLogin.module.css';

const providers: SocialProvider[] = [
  { name: 'google', label: 'Google' },
  { name: 'github', label: 'GitHub' },
  { name: 'vk', label: 'VK' },
];

interface SocialLoginProps {
  onProviderClick: (provider: string) => void;
}

export const SocialLogin = ({ onProviderClick }: SocialLoginProps) => {
  return (
    <div className={styles.container}>
      {providers.map((provider) => (
        <Button
          key={provider.name}
          variant="social"
          onClick={() => onProviderClick(provider.name)}
          aria-label={`Войти через ${provider.label}`}
        >
          {provider.label}
        </Button>
      ))}
    </div>
  );
};