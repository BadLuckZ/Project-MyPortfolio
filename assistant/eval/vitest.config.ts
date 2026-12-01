import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["eval/**/*.eval.ts"],
    silent: false,
  },
});
