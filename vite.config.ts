import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  define: {
    __REACT_DEVTOOLS_GLOBAL_HOOK__: '({ isDisabled: true })'
  },
  optimizeDeps: {
    include: ['react/jsx-runtime']
  }
});
