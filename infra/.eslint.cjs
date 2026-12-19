module.exports = {
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended'
  ],
  rules: {
    // Дополнительные правила по желанию
    '@typescript-eslint/no-explicit-any': 'warn',
  },
};