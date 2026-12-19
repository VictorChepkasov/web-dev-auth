export interface Credentials {
  email: string;
  password: string;
}

export interface ValidationErrors {
  email?: string;
  password?: string;
  general?: string;
}

export interface SocialProvider {
  name: string;
  label: string;
  icon?: string;
}