export default [
  {
    ignores: ["node_modules/**"],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        clearInterval: "readonly",
        Date: "readonly",
        document: "readonly",
        Math: "readonly",
        setInterval: "readonly",
        window: "readonly",
      },
    },
    rules: {
      "no-constant-condition": "error",
      "no-debugger": "error",
      "no-undef": "error",
      "no-unused-vars": "error",
    },
  },
];
