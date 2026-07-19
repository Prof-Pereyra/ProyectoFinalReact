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
    rules: {
      // Los contexts (AuthContext / CartContext) exportan el Provider junto con
      // su hook (useAuth / useCart). Es el patrón habitual de Context API y la
      // regla solo afecta la granularidad del Fast Refresh en desarrollo.
      'react-refresh/only-export-components': 'off',

      // La carga de datos se hace con fetch dentro de useEffect, que requiere
      // marcar el estado de carga al iniciar la petición para mostrar el spinner.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])
