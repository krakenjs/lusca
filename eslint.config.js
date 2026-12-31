'use strict';

const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 2015,
            sourceType: 'commonjs',
            globals: globals.node
        },
        rules: {
            curly: 'error',
            eqeqeq: 'error',
            semi: 'error',
            'no-unused-vars': ['error', { args: 'none' }]
        }
    },
    {
        files: ['test/**/*.js'],
        languageOptions: {
            globals: globals.mocha
        }
    }
];
