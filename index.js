import {
  defineConfig,
  globalIgnores,
} from '@eslint/config-helpers';

import mocha from 'eslint-plugin-mocha';
import saneNode from 'eslint-config-sane-node';

export default defineConfig([
  saneNode,
  {
    files: [
      'bin/*.js',
    ],
    rules: {
      'no-console': 'off',
    },
  },
  {
    ...mocha.configs.flat.recommended,
    files: [
      'test/**/*-test.js',
    ],
    rules: {
      ...mocha.configs.flat.recommended.rules,
      'mocha/no-exclusive-tests': 'error',
      'mocha/no-empty-description': 'off',
    },
  },
  globalIgnores([
    'test/fixtures/',
  ]),
]);
