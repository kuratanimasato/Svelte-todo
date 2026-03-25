import prettier from 'eslint-config-prettier';
import path from 'node:path';
import { includeIgnoreFile } from '@eslint/compat';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';
import svelteParser from 'svelte-eslint-parser'; // 追加
import svelteConfig from './svelte.config.js';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
    includeIgnoreFile(gitignorePath),
    js.configs.recommended,
    ...ts.configs.recommended,
    ...svelte.configs.recommended,
    prettier,
    ...svelte.configs.prettier,
    {
        languageOptions: {
            globals: { ...globals.browser, ...globals.node }
        },
        rules: {
            'no-undef': 'off',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    args: 'all',
                    argsIgnorePattern: '^_',
                    caughtErrors: 'all',
                    caughtErrorsIgnorePattern: '^_',
                    destructuredArrayIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    ignoreRestSiblings: true
                }
            ]
        }
    },
    {
        files: ['**/*.svelte'],
        languageOptions: {
            // Svelteファイルには svelte-eslint-parser を使用
            parser: svelteParser,
            parserOptions: {
                // scriptタグ内のTS解析に typescript-eslint のパーサーを指定
                parser: ts.parser,
                projectService: true,
                extraFileExtensions: ['.svelte'],
                svelteConfig
            }
        }
    },
    {
        // .svelte.ts / .svelte.js (Runesを直接書くファイル) 用の設定
        files: ['**/*.svelte.ts', '**/*.svelte.js'],
        languageOptions: {
            parser: ts.parser,
            parserOptions: {
                projectService: true,
            }
        }
    }
);
