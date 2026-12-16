// ============ QUÉ ES ============
// Reglas de ESLint (revisa el estilo y errores del código).
// ============ SE COMUNICA CON ============
// Recibe de: npm run lint
// Llama a:   plugins de React hooks y refresh
// ============ DÓNDE ESTÁ ============
// archivos *.test.* -> reconoce describe, it y expect de Jasmine

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // En los archivos de prueba existen describe, it, expect, spyOn... (vienen de Jasmine)
    files: ['**/*.test.{js,jsx}', 'src/test-setup.js'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.jasmine },
    },
  },
])
