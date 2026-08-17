import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = path.resolve(__dirname);

export default defineConfig({
  plugins: [react()],
  define: {
    __DEV__: true,
    "process.env.NODE_ENV": JSON.stringify("development"),
  },
  resolve: {
    alias: {
      "react-native": "react-native-web",
      "expo-keep-awake": path.join(root, "shims/keep-awake.ts"),
      "@emergencyiq/engine": path.resolve(root, "../engine/src/index.ts"),
    },
    dedupe: ["react", "react-dom"],
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },
});
