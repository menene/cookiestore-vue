import js from "@eslint/js"
import pluginVue from "eslint-plugin-vue"
import configPrettier from "eslint-config-prettier"
import globals from "globals"

export default [
  { ignores: ["dist", "node_modules", "storybook-static"] },
  js.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    files: ["**/*.{js,vue}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        ...globals.browser,
        ...globals.es2020,
      },
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-console": "warn",
      "vue/multi-word-component-names": "off",
    },
  },
  {
    files: ["src/tests/**/*.{js,vue}", "**/*.test.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        describe: "readonly",
        it: "readonly",
        expect: "readonly",
        vi: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
        beforeAll: "readonly",
        afterAll: "readonly",
      },
    },
    rules: {
      "no-console": "off",
    },
  },
  configPrettier,
]
