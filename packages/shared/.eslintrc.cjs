module.exports = {
  root: true,
  env: {
    node: true,
    es2022: true,
  },
  extends: ['../../.eslintrc.base.cjs'],
  rules: {
    'no-console': 'off', // Allow console in shared package
  },
  ignorePatterns: [
    'node_modules/',
    'dist/',
    'build/',
    '*.config.js',
    '*.config.ts',
  ],
};
