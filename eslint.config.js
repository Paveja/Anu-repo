export default [
  { ignores: ['dist/**', '.preview-dist/**', '.skills/**'] },
  {
    files: ['**/*.js'],
    rules: {
      'no-unused-vars': 'error',
      'no-unreachable': 'error',
      'no-constant-condition': 'error',
      eqeqeq: 'error',
      'no-undef': 'error',
    },
  },
  {
    files: ['public/app.js'],
    languageOptions: {
      globals: {
        document: 'readonly',
        crypto: 'readonly',
        localStorage: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
      },
    },
  },
  {
    files: ['scripts/*.js'],
    languageOptions: { globals: { console: 'readonly' } },
  },
];
