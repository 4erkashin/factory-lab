import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["docs/design"],
  printWidth: 80,
  sortImports: {
    groups: ["builtin", { newlinesBetween: false }, "external", "internal"],
  },
});
