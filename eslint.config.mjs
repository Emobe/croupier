import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

/** Ban imports of packages that sit above the current one. */
const noImports = (...names) => ({
  'no-restricted-imports': ['error', { patterns: names.flatMap((name) => [name, `${name}/*`]) }],
});

export default tseslint.config(
  { ignores: ['**/dist/**', 'legacy/**', '.prettierrc.js'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  {
    files: ['packages/*/src/**/*.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        { object: 'Math', property: 'random', message: 'Use the seed stored in the game state.' },
      ],
    },
  },
  { files: ['packages/core/**/*.ts'], rules: noImports('croupier-engine', 'croupier-rules') },
  { files: ['packages/engine/**/*.ts'], rules: noImports('croupier-rules') },
);
