import globals from "globals"
import tseslint from "typescript-eslint"
import { defineConfig } from "eslint/config"
import eslintPluginPrettier from "eslint-plugin-prettier"

export default defineConfig([
	{ files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], languageOptions: { globals: globals.node } },
	tseslint.configs.recommended,
	{
		plugins: {
			prettier: eslintPluginPrettier
		},
		rules: {
			"@typescript-eslint/no-explicit-any": "warn",
			"@typescript-eslint/no-unused-vars": "warn",
			"prettier/prettier": [
				"warn",
				{
					arrowParens: "always",
					semi: false,
					tabWidth: 4,
					endOfLine: "auto",
					useTabs: true,
					singleQuote: false,
					printWidth: 120
				}
			]
		},
		ignores: ["**/node_modules/", "**/dist/"]
	}
])
