import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/MonsterQuest-Database/" : "/",
  server: { host: "0.0.0.0" },
});
