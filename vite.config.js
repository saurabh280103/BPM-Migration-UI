import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,

    proxy: {
     "/api": {
  target: "http://localhost:8085",
  changeOrigin: true,
  timeout: 600000,
  proxyTimeout: 600000,

  configure: (proxy) => {
    proxy.on("proxyReq", (proxyReq) => {
      proxyReq.removeHeader("origin");
    });
  },
},

      "/hello": {
        target: "http://localhost:8085",
        changeOrigin: true,
        timeout: 600000,
        proxyTimeout: 600000,
      },
    },
  },
});