import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["dist"] },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
    },
    rules: { ...js.configs.recommended.rules },
  },
  {
    files: ["vite.config.js"],
    languageOptions: { globals: globals.node },
  },
];
