import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  // 1. 忽略文件 (替代 .eslintignore)
  { ignores: ["dist", "node_modules", "build"] },

  // 2. 引入 JS 推荐配置 (对应 eslint:recommended)
  js.configs.recommended,

  // 3. 引入 TypeScript 推荐配置 (对应 plugin:@typescript-eslint/recommended)
  // tseslint.configs.recommended 是一个数组，所以需要展开
  ...tseslint.configs.recommended,

  // 4. 通用配置与全局变量 (对应 env 和 parserOptions)
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      // 对应 parser: "@typescript-eslint/parser"
      // typescript-eslint 的配置数组通常已包含 parser，但这里显式指定更安全
      parser: tseslint.parser,

      // 对应 env: { browser: true, node: true, es2021: true }
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
      },
    },
    // 对应 plugins: ["prettier"]
    plugins: {
      prettier: prettierPlugin,
    },
    // 对应 extends: ["prettier", "plugin:prettier/recommended"]
    // 这里我们需要手动合并 prettierConfig 的规则来关闭冲突的格式化规则
    rules: {
      ...prettierConfig.rules, // 关闭 ESLint 中与 Prettier 冲突的规则
      "prettier/prettier": "error", // 开启 Prettier 错误提示
    },
  },

  // 5. 你的自定义规则 (对应 rules)
  {
    rules: {
      "no-case-declarations": "off",
      "no-constant-condition": "off",
      "@typescript-eslint/ban-ts-comment": "off",
    },
  },
];
