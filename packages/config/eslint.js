import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import importX from "eslint-plugin-import-x";
import prettier from "eslint-config-prettier/flat";

export default defineConfig(
  globalIgnores(["**/dist/", "**/.expo/", "**/coverage/", "**/.turbo/"]),

  js.configs.recommended,
  tseslint.configs.strict,

  {
    plugins: { "import-x": importX },
    rules: {
      "import-x/no-extraneous-dependencies": "error",
    },
  },
  {
    plugins: { "import-x": importX },
    rules: {
      "import-x/no-extraneous-dependencies": "error",
    },
  },

  prettier,
);
